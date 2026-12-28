// The student's starting state. Confidence runs from 0 (they get it) to 1 (sure they're right).
export const STARTING_CONFIDENCE = 0.9

/** What the start page says the student has wrong. */
export const MISTAKE =
  'Your student is learning to code. They think `=` means both sides are equal, like in math. In code, it means something else!'

export const OPENING_LINE =
  "I wrote `x = 5` and then `x = x + 1`, but that's impossible. Nothing equals itself plus one!"

export type Mood = 'sure' | 'confused' | 'figuring_it_out'

/** Turns the student's confidence into how they should sound. */
export function getMood(confidence: number): Mood {
  if (confidence > 0.7) return 'sure'
  if (confidence >= 0.4) return 'confused'
  return 'figuring_it_out'
}
