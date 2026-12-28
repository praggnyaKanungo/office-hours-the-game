import { type FormEvent, useRef, useState } from 'react'
import { MAX_MESSAGE_LENGTH } from '../game/messages.ts'
import { GAME_NAME } from '../game/name.ts'
import { getMood } from '../game/student.ts'
import type { Student } from '../game/students.ts'
import { StudentSprite } from '../pixel/StudentSprite.tsx'
import { ChatHistory } from './ChatHistory.tsx'
import './ChatPage.css'
import { CodeText } from './CodeText.tsx'
import { DialogueText } from './DialogueText.tsx'
import { stripBackticks } from './stripBackticks.ts'
import type { Chat } from './useChat.ts'

/** Stays on screen, because the opening line goes away after one turn. */
const CODE = '`x = 5` and then `x = x + 1`'

type ChatPageProps = {
  student: Student
  chat: Chat
  onStartQuiz: () => void
}

export function ChatPage({ student, chat, onStartQuiz }: ChatPageProps) {
  const { messages, confidence, isWaiting, error, send } = chat
  const [draft, setDraft] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [isHistoryOpen, setIsHistoryOpen] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  // Only the latest of each is on screen. The rest is in the chat history.
  const lastReply = messages.findLast(({ from }) => from === 'student')
  const lastQuestion = messages.findLast(({ from }) => from === 'player')

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const text = draft.trim()
    if (!text || isWaiting) return

    setDraft('')
    inputRef.current?.focus()
    const sent = await send(text)
    // Put the message back, unless the player has started a new one.
    if (!sent) setDraft((current) => current || text)
  }

  return (
    <main className="game">
      <header className="game-header">
        <h1>{GAME_NAME}</h1>
        <button
          type="button"
          className="button button-secondary"
          onClick={() => setIsHistoryOpen(true)}
        >
          Chat history
        </button>
      </header>

      <p className="code-line">
        The code: <CodeText text={CODE} />
      </p>
      <div className="stage">
        <StudentSprite
          studentId={student.id}
          face={isWaiting ? 'thinking' : getMood(confidence)}
          isTalking={isTyping && !isWaiting}
        />
      </div>

      <section
        className="dialogue pixel-box"
        aria-label={`${student.name} says`}
      >
        <h2 className="name-tag">{student.name}</h2>
        {isWaiting ? (
          <p className="dialogue-text thinking">Hmm…</p>
        ) : (
          lastReply && (
            <DialogueText
              key={messages.length}
              text={lastReply.text}
              onTypingChange={setIsTyping}
            />
          )
        )}
        {/* Screen readers get the whole reply at once, not letter by letter. */}
        <p className="visually-hidden" aria-live="polite">
          {isWaiting
            ? `${student.name} is thinking`
            : lastReply && stripBackticks(lastReply.text)}
        </p>
      </section>

      <p className="you-said">
        {lastQuestion ? (
          <>
            <strong>You said:</strong> <CodeText text={lastQuestion.text} />
          </>
        ) : (
          `Ask good questions until ${student.name} works it out. Just giving the answer won't help much.`
        )}
      </p>

      {error && (
        <p className="error" role="alert">
          <CodeText text={error} />
        </p>
      )}

      <form className="composer" onSubmit={handleSubmit}>
        <label htmlFor="message" className="visually-hidden">
          Your message to {student.name}
        </label>
        <input
          id="message"
          className="pixel-box"
          ref={inputRef}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder={`Ask ${student.name} something…`}
          maxLength={MAX_MESSAGE_LENGTH}
          autoComplete="off"
          autoFocus
        />
        <button
          type="submit"
          className="button"
          disabled={isWaiting || !draft.trim()}
        >
          Send
        </button>
        <button
          type="button"
          className="button button-secondary"
          disabled={isWaiting}
          onClick={onStartQuiz}
        >
          Give {student.name} the quiz
        </button>
      </form>

      {isHistoryOpen && (
        <ChatHistory
          messages={messages}
          studentName={student.name}
          onClose={() => setIsHistoryOpen(false)}
        />
      )}
    </main>
  )
}
