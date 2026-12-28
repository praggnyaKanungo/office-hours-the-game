import { useState } from 'react'
import { type ChatMessage, RECENT_MESSAGES } from '../game/messages.ts'
import { OPENING_LINE, STARTING_CONFIDENCE } from '../game/student.ts'
import type { StudentId } from '../game/students.ts'
import { playTurn } from './playTurn.ts'
import { WORKER_URL } from './workerUrl.ts'

/** Everything the chat page needs to know about the current game. */
export function useChat(studentId: StudentId) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { from: 'student', text: OPENING_LINE },
  ])
  const [confidence, setConfidence] = useState(STARTING_CONFIDENCE)
  const [isWaiting, setIsWaiting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  /** Returns false if the turn failed, so the page can offer the text again. */
  async function send(text: string): Promise<boolean> {
    const nextMessages: ChatMessage[] = [...messages, { from: 'player', text }]
    setMessages(nextMessages)
    setIsWaiting(true)
    setError(null)

    try {
      const turn = await playTurn(
        {
          studentId,
          misconceptionId: 'equals_means_equal',
          confidence,
          messages: nextMessages.slice(-RECENT_MESSAGES),
        },
        WORKER_URL,
      )
      setConfidence(turn.confidence)
      setMessages([...nextMessages, { from: 'student', text: turn.reply }])
      return true
    } catch (caught) {
      // The turn didn't happen, so take the player's message back out.
      setMessages(messages)
      setError(caught instanceof Error ? caught.message : 'Something went wrong.')
      return false
    } finally {
      setIsWaiting(false)
    }
  }

  return { messages, confidence, isWaiting, error, send }
}

export type Chat = ReturnType<typeof useChat>
