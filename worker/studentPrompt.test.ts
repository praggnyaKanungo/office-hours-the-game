import { describe, expect, it } from 'vitest'
import type { TurnRequest } from '../src/game/messages.ts'
import { buildStudentInstructions } from './studentPrompt.ts'

function instructions(confidence: number, playerText: string): string {
  const request: TurnRequest = {
    studentId: 'kit',
    misconceptionId: 'equals_means_equal',
    confidence,
    messages: [{ from: 'player', text: playerText }],
  }
  return buildStudentInstructions(request)
}

describe('buildStudentInstructions', () => {
  it('only gives the student the right idea once their confidence is low', () => {
    const rightIdea = 'works out the right side first'
    expect(instructions(0.9, 'hi')).not.toContain(rightIdea)
    expect(instructions(0.5, 'hi')).not.toContain(rightIdea)
    expect(instructions(0.3, 'hi')).toContain(rightIdea)
  })

  it('uses the chosen student', () => {
    expect(instructions(0.9, 'hi')).toContain('You are Kit (they/them)')
  })

  it('keeps "assignment" off limits until the player uses it', () => {
    const offLimits = 'You have never heard the word "assignment"'
    expect(instructions(0.9, 'What runs first?')).toContain(offLimits)
    expect(instructions(0.9, '= means assignment')).not.toContain(offLimits)
  })
})
