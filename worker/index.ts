import type { Env } from './gemini.ts'
import { runTurn } from './turn.ts'
import { parseTurnRequest } from './validate.ts'

function errorResponse(status: number, error: string): Response {
  return Response.json({ error }, { status })
}

function isRateLimit(error: unknown): boolean {
  return error instanceof Error && 'status' in error && error.status === 429
}

function isKeyProblem(error: unknown): boolean {
  return error instanceof Error && /api.?key/i.test(error.message)
}

async function handleTurn(request: Request, env: Env): Promise<Response> {
  const body: unknown = await request.json().catch(() => null)
  const turnRequest = parseTurnRequest(body)
  if (!turnRequest) return errorResponse(400, "That request isn't valid.")

  try {
    return Response.json(await runTurn(env, turnRequest))
  } catch (error) {
    // The details stay in the Worker's own log.
    console.error(error)
    if (isRateLimit(error)) {
      return errorResponse(429, "We've hit Gemini's free limit. Wait a bit and try again.")
    }
    if (isKeyProblem(error)) {
      return errorResponse(500, "Gemini didn't accept the API key. Check .dev.vars.")
    }
    return errorResponse(502, "No reply came back. Try sending that again.")
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url)
    if (pathname !== '/api/turn') return errorResponse(404, 'Not found.')
    if (request.method !== 'POST') return errorResponse(405, 'Use POST.')
    return handleTurn(request, env)
  },
}
