import { runTurn } from './turn.ts'
import { parseTurnRequest } from './validate.ts'
import type { VisitorLimit } from './visitorLimit.ts'

export { VisitorLimit } from './visitorLimit.ts'

type WorkerEnv = {
  GEMINI_API_KEY: string
  VISITOR_LIMIT: DurableObjectNamespace<VisitorLimit>
}

// Browsers only let this site use the Worker's replies.
const CORS_HEADERS = {
  'Access-Control-Allow-Origin': 'https://praggnyakanungo.github.io',
  'Access-Control-Allow-Headers': 'Content-Type',
}

function jsonResponse(body: unknown, status = 200): Response {
  return Response.json(body, { status, headers: CORS_HEADERS })
}

function errorResponse(status: number, error: string): Response {
  return jsonResponse({ error }, status)
}

function isRateLimit(error: unknown): boolean {
  return error instanceof Error && 'status' in error && error.status === 429
}

function isKeyProblem(error: unknown): boolean {
  return error instanceof Error && /api.?key/i.test(error.message)
}

/** Gemini's free tier isn't allowed for players in some countries, so we only open in the US. */
function isOutsideUS(request: Request): boolean {
  const country = request.cf?.country
  return country !== undefined && country !== 'US'
}

function countMessage(request: Request, env: WorkerEnv): Promise<boolean> {
  const visitor = request.headers.get('CF-Connecting-IP') ?? 'unknown'
  return env.VISITOR_LIMIT.getByName(visitor).countMessage()
}

async function handleTurn(request: Request, env: WorkerEnv): Promise<Response> {
  if (isOutsideUS(request)) {
    return errorResponse(403, 'Sorry, office hours are only open in the US for now.')
  }

  const body: unknown = await request.json().catch(() => null)
  const turnRequest = parseTurnRequest(body)
  if (!turnRequest) return errorResponse(400, "That request isn't valid.")

  try {
    if (!(await countMessage(request, env))) {
      return errorResponse(429, "That's all your messages for today. Come back tomorrow!")
    }
    return jsonResponse(await runTurn(env, turnRequest))
  } catch (error) {
    // The details stay in the Worker's own log.
    console.error(error)
    if (isRateLimit(error)) {
      return errorResponse(
        429,
        'Office hours are full! This free game can only answer so many messages. Try again in a minute, or come back tomorrow.',
      )
    }
    if (isKeyProblem(error)) {
      return errorResponse(500, "Gemini didn't accept the game's API key.")
    }
    return errorResponse(502, 'No reply came back. Try sending that again.')
  }
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const { pathname } = new URL(request.url)
    if (pathname !== '/api/turn') return errorResponse(404, 'Not found.')
    // Browsers ask permission with OPTIONS before calling another site.
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS_HEADERS })
    }
    if (request.method !== 'POST') return errorResponse(405, 'Use POST.')
    return handleTurn(request, env)
  },
}
