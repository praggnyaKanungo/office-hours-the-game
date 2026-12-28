export type QuizQuestion = {
  id: string
  prompt: string
  options: string[]
  correctAnswer: string
  /** What someone who thinks `=` means "both sides are equal" would pick. */
  misconceptionAnswer: string
  /** The student gets this right only if their confidence is below this number. */
  threshold: number
}

export type QuizResult = {
  questionId: string
  studentAnswer: string
  isCorrect: boolean
}

export const QUIZ: QuizQuestion[] = [
  {
    id: 'add-one',
    prompt: '`x = 5`, then `x = x + 1`. What is x now?',
    options: ['5', '6', "Nothing, that's impossible"],
    correctAnswer: '6',
    misconceptionAnswer: "Nothing, that's impossible",
    threshold: 0.6,
  },
  {
    id: 'copy-then-change',
    prompt: '`a = 3`, then `b = a`, then `a = 10`. What is b now?',
    options: ['3', '10', '13'],
    correctAnswer: '3',
    misconceptionAnswer: '10',
    threshold: 0.5,
  },
  {
    id: 'swap-sides',
    prompt: '`x = 5` works. What happens if you write `5 = x` instead?',
    options: ['It does the same thing', "It's an error", 'x becomes 0'],
    correctAnswer: "It's an error",
    misconceptionAnswer: 'It does the same thing',
    threshold: 0.4,
  },
]

/** The student's answer to one question, decided only by their confidence. */
export function answerQuestion(
  question: QuizQuestion,
  confidence: number,
): QuizResult {
  const isCorrect = confidence < question.threshold
  return {
    questionId: question.id,
    studentAnswer: isCorrect ? question.correctAnswer : question.misconceptionAnswer,
    isCorrect,
  }
}

/** The student's answers to the whole quiz, in order. */
export function takeQuiz(confidence: number): QuizResult[] {
  return QUIZ.map((question) => answerQuestion(question, confidence))
}

/** The player wins if the student got every question right. */
export function playerWins(results: QuizResult[]): boolean {
  return results.every((result) => result.isCorrect)
}
