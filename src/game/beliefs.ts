// Every label the judge can give a player's message.
export const LABELS = [
  'probing_question',
  'useful_example',
  'tells_answer',
  'vague_or_off_topic',
  'reinforces_misconception',
] as const

export type Label = (typeof LABELS)[number]

// How much each label moves the student's confidence. Tune these by playing.
// `Record<Label, number>` makes TypeScript complain if a label is missing.
const CONFIDENCE_CHANGE: Record<Label, number> = {
  probing_question: -0.1,
  useful_example: -0.2,
  tells_answer: -0.03,
  vague_or_off_topic: 0,
  reinforces_misconception: 0.05,
}

/** The student's new confidence after a message with this label, kept from 0 to 1. */
export function updateConfidence(confidence: number, label: Label): number {
  const next = confidence + CONFIDENCE_CHANGE[label]
  // Round to 2 decimals, because 0.9 - 0.2 is 0.7000000000000001 in JavaScript
  // and that would leave the student in the wrong mood.
  const rounded = Math.round(next * 100) / 100
  return Math.min(1, Math.max(0, rounded))
}
