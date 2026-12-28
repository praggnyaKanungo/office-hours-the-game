/** The text, without the backticks that mark code. */
export function stripBackticks(text: string): string {
  return text.replaceAll(/`([^`]+)`/g, '$1')
}
