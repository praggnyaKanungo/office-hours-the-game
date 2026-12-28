import { useEffect, useState } from 'react'

/** Each one needs a matching `[data-background]` block in index.css. */
export const BACKGROUNDS = ['blue', 'pink', 'black', 'white'] as const

export type Background = (typeof BACKGROUNDS)[number]

const STORAGE_KEY = 'background'

function loadBackground(): Background {
  const saved = localStorage.getItem(STORAGE_KEY)
  return BACKGROUNDS.find((background) => background === saved) ?? 'blue'
}

/** The player's background color, remembered in this browser. */
export function useBackground() {
  const [background, setBackground] = useState(loadBackground)

  useEffect(() => {
    document.documentElement.dataset.background = background
    localStorage.setItem(STORAGE_KEY, background)
  }, [background])

  return [background, setBackground] as const
}
