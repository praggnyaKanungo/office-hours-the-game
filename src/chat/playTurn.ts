import type { TurnRequest, TurnResult } from '../game/messages.ts'

/** How many of the latest messages the Worker gets to see. */
export const RECENT_MESSAGES = 12

/**
 * Sends one turn to the Worker. Throws an Error with a readable message if it
 * fails. The browser leaves `baseUrl` empty, and the terminal chat sets it.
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
    throw new Error("Can't reach your student. Is `npm run worker` running?")
  }
  if (!response.ok) throw new Error(data.error)
  return data
}
