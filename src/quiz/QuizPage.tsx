import { useEffect, useRef } from 'react'
import { CodeText } from '../chat/CodeText.tsx'
import { QUIZ, playerWins, takeQuiz } from '../game/quiz.ts'
import type { Student } from '../game/students.ts'
import { StudentSprite } from '../pixel/StudentSprite.tsx'
import './QuizPage.css'

type QuizPageProps = {
  student: Student
  confidence: number
  onKeepTutoring: () => void
  onPlayAgain: () => void
}

export function QuizPage({
  student,
  confidence,
  onKeepTutoring,
  onPlayAgain,
}: QuizPageProps) {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const results = takeQuiz(confidence)
  const hasWon = playerWins(results)
  const score = results.filter((result) => result.isCorrect).length

  // The chat may have been scrolled down, so start this page at the top.
  useEffect(() => {
    window.scrollTo(0, 0)
    headingRef.current?.focus()
  }, [])

  return (
    <main className="quiz">
      <StudentSprite studentId={student.id} face={hasWon ? 'happy' : 'confused'} />
      <h1 ref={headingRef} tabIndex={-1}>
        {hasWon ? `${student.name} passed!` : `${student.name} isn't there yet`}
      </h1>
      <p className="quiz-summary">
        {hasWon
          ? `All ${QUIZ.length} right! You asked the questions, and ${student.name} worked it out.`
          : `${score} of ${QUIZ.length} right. See what's still mixed up, then go back and help.`}
      </p>

      <ol className="questions">
        {QUIZ.map((question, index) => {
          const { studentAnswer, isCorrect } = results[index]
          return (
            <li key={question.id} className={`pixel-box ${isCorrect ? 'right' : 'wrong'}`}>
              <h2>
                <CodeText text={question.prompt} />
              </h2>
              <ul className="options">
                {question.options.map((option) => (
                  <li
                    key={option}
                    className={option === studentAnswer ? 'picked' : undefined}
                  >
                    <CodeText text={option} />
                    {option === studentAnswer && (
                      <strong>
                        {student.name}'s answer {isCorrect ? '✓ right' : '✗ wrong'}
                      </strong>
                    )}
                  </li>
                ))}
              </ul>
            </li>
          )
        })}
      </ol>

      {hasWon ? (
        <button type="button" className="button" onClick={onPlayAgain}>
          Play again
        </button>
      ) : (
        <button type="button" className="button" onClick={onKeepTutoring}>
          Keep teaching {student.name}
        </button>
      )}
    </main>
  )
}
