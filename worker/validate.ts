import {
  type ChatMessage,
  MAX_MESSAGE_LENGTH,
  type MisconceptionId,
  RECENT_MESSAGES,
  type TurnRequest,
} from '../src/game/messages.ts'
import { STUDENTS, type StudentId } from '../src/game/students.ts'

const MISCONCEPTION_IDS: MisconceptionId[] = ['equals_means_equal']

// Gemini writes the student's replies, so they can be longer than a player's message.
const MAX_REPLY_LENGTH = 4000

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isMisconceptionId(value: unknown): value is MisconceptionId {
  return MISCONCEPTION_IDS.some((id) => id === value)
}

function isStudentId(value: unknown): value is StudentId {
  return STUDENTS.some(({ id }) => id === value)
}

function parseMessage(value: unknown): ChatMessage | null {
  if (!isObject(value)) return null
  const { from, text } = value
  if (from !== 'player' && from !== 'student') return null
  if (typeof text !== 'string' || text.trim() === '') return null
  const maxLength = from === 'player' ? MAX_MESSAGE_LENGTH : MAX_REPLY_LENGTH
  if (text.length > maxLength) return null
  return { from, text }
}

/**
 * Checks data from outside the Worker. Returns null if anything is wrong.
 * It copies only the fields we know, so extras such as a "prompt" are dropped.
 */
export function parseTurnRequest(value: unknown): TurnRequest | null {
  if (!isObject(value)) return null
  const { studentId, misconceptionId, confidence, messages } = value

  if (!isStudentId(studentId)) return null
  if (!isMisconceptionId(misconceptionId)) return null
  if (typeof confidence !== 'number') return null
  if (!(confidence >= 0 && confidence <= 1)) return null
  if (!Array.isArray(messages)) return null
  if (messages.length > RECENT_MESSAGES) return null

  const parsed = messages.map(parseMessage)
  if (!parsed.every((message) => message !== null)) return null
  // The student always replies to the player, so the player must have spoken last.
  if (parsed.at(-1)?.from !== 'player') return null

  return { studentId, misconceptionId, confidence, messages: parsed }
}
