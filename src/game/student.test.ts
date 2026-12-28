import { expect, it } from 'vitest'
import { type Mood, getMood } from './student'

it.each<[number, Mood]>([
  [0.9, 'sure'],
  [0.71, 'sure'],
  [0.7, 'confused'],
  [0.4, 'confused'],
  [0.39, 'figuring_it_out'],
  [0, 'figuring_it_out'],
])('at confidence %d the student is %s', (confidence, mood) => {
  expect(getMood(confidence)).toBe(mood)
})
