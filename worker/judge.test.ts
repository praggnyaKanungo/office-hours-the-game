import { describe, expect, it } from 'vitest'
import { LABELS } from '../src/game/beliefs.ts'
import { parseLabel } from './judge.ts'

describe('parseLabel', () => {
  it.each(LABELS)('accepts %s', (label) => {
    expect(parseLabel(JSON.stringify({ label }))).toBe(label)
  })

  it.each([
    ['nothing', ''],
    ['text that is not JSON', 'probing_question'],
    ['an unknown label', '{"label":"great_question"}'],
    ['no label', '{"score":1}'],
    ['two labels', '{"label":["probing_question","useful_example"]}'],
    ['null', 'null'],
  ])('treats %s as vague_or_off_topic', (_case, json) => {
    expect(parseLabel(json)).toBe('vague_or_off_topic')
  })
})
