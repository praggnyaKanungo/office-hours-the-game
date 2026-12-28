import { useEffect, useState } from 'react'

const MS_PER_CHARACTER = 24

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Counts up to `length`, one character at a time, like dialogue in a game.
 * Use it in a component with a `key`, so that new text starts from zero.
 */
export function useTypewriter(length: number) {
  const [typed, setTyped] = useState(() => (prefersReducedMotion() ? length : 0))
  const isTyping = typed < length

  useEffect(() => {
    if (!isTyping) return
    const timer = setInterval(() => setTyped((n) => n + 1), MS_PER_CHARACTER)
    return () => clearInterval(timer)
  }, [isTyping])

  return { typed, isTyping, finish: () => setTyped(length) }
}
