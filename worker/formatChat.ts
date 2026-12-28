import type { ChatMessage } from '../src/game/messages.ts'

/** Turns messages into "Tutor: ..." and "Student: ..." lines for a prompt. */
export function formatChat(
  messages: ChatMessage[],
  studentName = 'Student',
): string {
  return messages
    .map(({ from, text }) => `${from === 'player' ? 'Tutor' : studentName}: ${text}`)
    .join('\n')
}
