import { describe, expect, it } from 'vitest'
import { type Label, updateConfidence } from './beliefs'
import { STARTING_CONFIDENCE } from './student'

function afterMessages(labels: Label[]): number {
  return labels.reduce(updateConfidence, STARTING_CONFIDENCE)
}

describe('updateConfidence', () => {
  // toBeCloseTo, because decimals like 0.1 aren't exact in JavaScript.
  it.each<[Label, number]>([
    ['probing_question', 0.4],
    ['useful_example', 0.3],
    ['tells_answer', 0.47],
    ['vague_or_off_topic', 0.5],
    ['reinforces_misconception', 0.55],
  ])('%s moves 0.5 to %d', (label, expected) => {
    expect(updateConfidence(0.5, label)).toBeCloseTo(expected)
  })

  it('never goes below 0', () => {
    expect(updateConfidence(0.05, 'useful_example')).toBe(0)
  })

  it('never goes above 1', () => {
    expect(updateConfidence(0.98, 'reinforces_misconception')).toBe(1)
  })

  it('lands on exactly 0.7 after one useful example', () => {
    expect(updateConfidence(STARTING_CONFIDENCE, 'useful_example')).toBe(0.7)
  })

  it('keeps the student sure after being told the answer 5 times', () => {
    const labels = Array<Label>(5).fill('tells_answer')
    expect(afterMessages(labels)).toBeGreaterThan(0.7)
  })

  it('gets the student below 0.4 with a mix of good questions and examples', () => {
    expect(
      afterMessages([
        'probing_question',
        'useful_example',
        'probing_question',
        'useful_example',
      ]),
    ).toBeLessThan(0.4)
  })
})
