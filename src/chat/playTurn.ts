import type { TurnRequest, TurnResult } from '../game/messages.ts'

/**
 * Sends one turn to the Worker. Throws an Error with a readable message if it
 * fails. `baseUrl` is empty when the Worker is at the same address as the page.
 */
export async function playTurn(
  request: TurnRequest,
  baseUrl = '',
): Promise<TurnResult> {
  const response = await fetch(`${baseUrl}/api/turn`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  }).catch(() => null)

  // No JSON means that something other than our Worker answered, or nothing did.
  const data = (await response?.json().catch(() => null)) as
    | (TurnResult & { error?: string })
    | null
    | undefined
  if (!response || !data) {
    // Vite sets `import.meta.env`, so the terminal chat doesn't have it.
    const hint = import.meta.env?.PROD
      ? 'Try again in a bit.'
      : 'Is `npm run worker` running?'
    throw new Error(`Can't reach your student. ${hint}`)
  }
  if (!response.ok) throw new Error(data.error)
  return data
}
