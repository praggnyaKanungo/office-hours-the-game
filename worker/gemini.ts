import { GoogleGenAI } from '@google/genai'

// If the replies or labels aren't good enough, try 'gemini-3.8-flash'.
const MODEL = 'gemini-3.5-flash-lite'

export type Env = {
  GEMINI_API_KEY: string
}

type GeminiRequest = {
  instructions: string
  input: string
  /** Set this to get JSON in this shape instead of plain text. */
  jsonSchema?: Record<string, unknown>
}

/**
 * Sends one request to Gemini and returns its text, or '' if it didn't finish.
 * Throws if the request itself fails, such as at the rate limit.
 */
export async function askGemini(
  env: Env,
  { instructions, input, jsonSchema }: GeminiRequest,
): Promise<string> {
  const ai = new GoogleGenAI({ apiKey: env.GEMINI_API_KEY })
  const interaction = await ai.interactions.create({
    model: MODEL,
    system_instruction: instructions,
    input,
    generation_config: { thinking_level: 'low' },
    response_format: jsonSchema && {
      type: 'text',
      mime_type: 'application/json',
      schema: jsonSchema,
    },
    // We send the chat each time, so Gemini doesn't need to keep a copy.
    store: false,
  })

  if (interaction.status !== 'completed') return ''
  return interaction.output_text?.trim() ?? ''
}
