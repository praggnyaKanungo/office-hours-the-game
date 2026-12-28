import { useState } from 'react'
import { BackgroundPicker } from './background/BackgroundPicker.tsx'
import { useBackground } from './background/useBackground.ts'
import { ChatPage } from './chat/ChatPage.tsx'
import { useChat } from './chat/useChat.ts'
import type { Student } from './game/students.ts'
import { QuizPage } from './quiz/QuizPage.tsx'
import { StartPage } from './start/StartPage.tsx'

type GameProps = {
  student: Student
  onPlayAgain: () => void
}

function Game({ student, onPlayAgain }: GameProps) {
  // The chat state lives here, so it survives a trip to the quiz and back.
  const chat = useChat(student.id)
  const [isQuizOpen, setIsQuizOpen] = useState(false)

  if (isQuizOpen) {
    return (
      <QuizPage
        student={student}
        confidence={chat.confidence}
        onKeepTutoring={() => setIsQuizOpen(false)}
        onPlayAgain={onPlayAgain}
      />
    )
  }
  return (
    <ChatPage
      student={student}
      chat={chat}
      onStartQuiz={() => setIsQuizOpen(true)}
    />
  )
}

function App() {
  const [student, setStudent] = useState<Student | null>(null)
  const [background, setBackground] = useBackground()

  return (
    <>
      {student ? (
        // "Play again" throws away this game and its chat.
        <Game student={student} onPlayAgain={() => setStudent(null)} />
      ) : (
        <StartPage onChoose={setStudent} />
      )}
      <BackgroundPicker value={background} onChange={setBackground} />
      <footer>
        <p>
          For players 18 and over in the US. The students are AI, and your
          messages go to Google Gemini, so don't share personal information.
        </p>
        <p>Created By Praggnya Kanungo 2026</p>
      </footer>
    </>
  )
}

export default App
