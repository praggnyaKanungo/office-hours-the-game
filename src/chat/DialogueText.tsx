import { useEffect } from 'react'
import { CodeText } from './CodeText.tsx'
import { stripBackticks } from './stripBackticks.ts'
import { useTypewriter } from './useTypewriter.ts'

type DialogueTextProps = {
  text: string
  onTypingChange: (isTyping: boolean) => void
}

/** The student's words, typed out one letter at a time. Click to skip ahead. */
export function DialogueText({ text, onTypingChange }: DialogueTextProps) {
  const { typed, isTyping, finish } = useTypewriter(stripBackticks(text).length)

  useEffect(() => {
    onTypingChange(isTyping)
  }, [isTyping, onTypingChange])

  return (
    <p className="dialogue-text" onClick={finish} aria-hidden="true">
      <CodeText text={text} shownLength={typed} />
    </p>
  )
}
