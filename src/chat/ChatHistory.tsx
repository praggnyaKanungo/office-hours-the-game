import { useEffect, useRef } from 'react'
import type { ChatMessage } from '../game/messages.ts'
import './ChatHistory.css'
import { CodeText } from './CodeText.tsx'

type ChatHistoryProps = {
  messages: ChatMessage[]
  studentName: string
  onClose: () => void
}

/** Everything said in this game so far, in a window over the game. */
export function ChatHistory({ messages, studentName, onClose }: ChatHistoryProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const listRef = useRef<HTMLOListElement>(null)

  // showModal() gives us the Escape key and keeps focus inside the window.
  useEffect(() => {
    const dialog = dialogRef.current
    dialog?.showModal()
    listRef.current?.scrollTo(0, listRef.current.scrollHeight)
    return () => dialog?.close()
  }, [])

  return (
    <dialog
      ref={dialogRef}
      className="history pixel-box"
      aria-labelledby="history-title"
      onCancel={onClose}
    >
      <header className="history-header">
        <h2 id="history-title">Your chat so far</h2>
        <button type="button" className="button button-secondary" onClick={onClose}>
          Close
        </button>
      </header>
      <ol ref={listRef} className="history-messages" tabIndex={0}>
        {messages.map(({ from, text }, index) => (
          <li key={index} className={`from-${from}`}>
            <strong>{from === 'student' ? studentName : 'You'}</strong>
            <p>
              <CodeText text={text} />
            </p>
          </li>
        ))}
      </ol>
    </dialog>
  )
}
