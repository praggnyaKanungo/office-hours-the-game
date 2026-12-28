// Talk to a student in the terminal. Keep `npm run worker` running in another window.
import { stdin, stdout } from 'node:process'
import { createInterface } from 'node:readline/promises'
import { playTurn } from '../src/chat/playTurn.ts'
import { type ChatMessage, RECENT_MESSAGES } from '../src/game/messages.ts'
import { OPENING_LINE, STARTING_CONFIDENCE, getMood } from '../src/game/student.ts'
import { getStudent } from '../src/game/students.ts'

const WORKER_URL = 'http://localhost:8787'

const student = getStudent('maya')

const terminal = createInterface({ input: stdin, output: stdout })
// Ctrl+C or Ctrl+D ends the chat.
terminal.on('close', () => process.exit())

let confidence = STARTING_CONFIDENCE
let messages: ChatMessage[] = [{ from: 'student', text: OPENING_LINE }]

console.log(`${student.name}: ${OPENING_LINE}\n`)

while (true) {
  const text = (await terminal.question('You: ')).trim()
  if (!text) continue

  const nextMessages: ChatMessage[] = [...messages, { from: 'player', text }]

  try {
    const turn = await playTurn(
      {
        studentId: student.id,
        misconceptionId: 'equals_means_equal',
        confidence,
        messages: nextMessages.slice(-RECENT_MESSAGES),
      },
      WORKER_URL,
    )
    // Only keep the turn once the student has answered, so a failed one can be retried.
    confidence = turn.confidence
    messages = [...nextMessages, { from: 'student', text: turn.reply }]
    console.log(`  [${turn.label}, confidence ${confidence}, ${getMood(confidence)}]`)
    console.log(`\n${student.name}: ${turn.reply}\n`)
  } catch (error) {
    console.log(`\n${error instanceof Error ? error.message : error}\n`)
  }
}
