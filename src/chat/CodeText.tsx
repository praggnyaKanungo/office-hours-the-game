type CodeTextProps = {
  text: string
  /** How many characters to show. The rest stay invisible but keep their space. */
  shownLength?: number
}

/** Shows text with `code in backticks` in a code font. */
export function CodeText({ text, shownLength = Infinity }: CodeTextProps) {
  let start = 0
  // With a capture group, split() keeps the code parts at the odd positions.
  return text.split(/`([^`]+)`/).map((part, index) => {
    const shownInPart = Math.max(0, shownLength - start)
    start += part.length

    const shown = part.slice(0, shownInPart)
    const hidden = part.slice(shownInPart)
    const content = (
      <>
        {shown}
        {hidden && <span className="not-typed-yet">{hidden}</span>}
      </>
    )
    if (index % 2 === 0) return <span key={index}>{content}</span>
    return (
      <code key={index} className={shown ? undefined : 'not-typed-yet'}>
        {content}
      </code>
    )
  })
}
