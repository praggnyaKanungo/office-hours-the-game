import type { Label } from './beliefs.ts'
import type { StudentId } from './students.ts'

export type ChatMessage = {
  from: 'player' | 'student'
  text: string
}

/** How many of the latest messages the Worker gets to see. */
export const RECENT_MESSAGES = 12

/** The longest message a player can send. */
export const MAX_MESSAGE_LENGTH = 500

export type MisconceptionId = 'equals_means_equal'

/** Everything the browser or terminal may send to the Worker. */
export type TurnRequest = {
  studentId: StudentId
  misconceptionId: MisconceptionId
  /** The student's confidence before the player's latest message. */
  confidence: number
  messages: ChatMessage[]
}

export type TurnResult = {
  /** What the judge thought of the player's message. */
  label: Label
  /** The student's confidence after that message. */
  confidence: number
  reply: string
}
