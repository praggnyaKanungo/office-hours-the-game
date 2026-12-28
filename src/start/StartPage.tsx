import { CodeText } from '../chat/CodeText.tsx'
import { GAME_NAME, GAME_SUBTITLE } from '../game/name.ts'
import { QUIZ } from '../game/quiz.ts'
import { MISTAKE } from '../game/student.ts'
import { STUDENTS, type Student } from '../game/students.ts'
import { StudentSprite } from '../pixel/StudentSprite.tsx'
import './StartPage.css'

export function StartPage({ onChoose }: { onChoose: (student: Student) => void }) {
  return (
    <main className="start">
      <h1>{GAME_NAME}</h1>
      <p className="subtitle">{GAME_SUBTITLE}</p>
      <div className="start-intro">
        <p>
          <CodeText text={MISTAKE} />
        </p>
        <p>
          Chat with them and ask questions that help them work it out. When you
          think they get it, give them the quiz.
        </p>
        <p>
          <strong>
            You win if they get all {QUIZ.length} quiz questions right!
          </strong>
        </p>
      </div>

      <h2>Who do you want to teach?</h2>
      <ul className="student-list">
        {STUDENTS.map((student) => (
          <li key={student.id}>
            <button
              type="button"
              className={`student-card pixel-box card-${student.id}`}
              onClick={() => onChoose(student)}
            >
              <StudentSprite studentId={student.id} face="sure" />
              <span className="student-name">{student.name}</span>
              <span>{student.pronouns}</span>
            </button>
          </li>
        ))}
      </ul>
    </main>
  )
}
