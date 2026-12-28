import { describe, expect, it } from 'vitest'
import { QUIZ, answerQuestion, playerWins, takeQuiz } from './quiz'
import { STARTING_CONFIDENCE } from './student'

const [firstQuestion] = QUIZ

function scoreAt(confidence: number): number {
  return takeQuiz(confidence).filter((result) => result.isCorrect).length
}

describe('answerQuestion', () => {
  it('gives the correct answer below the threshold', () => {
    expect(answerQuestion(firstQuestion, 0.59)).toEqual({
      questionId: firstQuestion.id,
      studentAnswer: firstQuestion.correctAnswer,
      isCorrect: true,
    })
  })

  it('gives the misconception answer above the threshold', () => {
    expect(answerQuestion(firstQuestion, 0.61)).toEqual({
      questionId: firstQuestion.id,
      studentAnswer: firstQuestion.misconceptionAnswer,
      isCorrect: false,
    })
  })

  it('is still wrong exactly at the threshold', () => {
    expect(answerQuestion(firstQuestion, 0.6).isCorrect).toBe(false)
  })
})

describe('the whole quiz', () => {
  it.each([
    [STARTING_CONFIDENCE, 0],
    [0.5, 1],
    [0.4, 2],
    [0.39, 3],
  ])('at confidence %d the student gets %d right', (confidence, score) => {
    expect(scoreAt(confidence)).toBe(score)
  })

  it('is a win only when all three are right', () => {
    expect(playerWins(takeQuiz(0.4))).toBe(false)
    expect(playerWins(takeQuiz(0.2))).toBe(true)
  })
})
