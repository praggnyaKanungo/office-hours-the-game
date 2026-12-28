import { updateConfidence } from '../src/game/beliefs.ts'
import type { TurnRequest, TurnResult } from '../src/game/messages.ts'
import { type Env, askGemini } from './gemini.ts'
import { judgeMessage } from './judge.ts'
import { buildStudentInput, buildStudentInstructions } from './studentPrompt.ts'

/** One turn: the judge picks a label, code moves the confidence, the student replies. */
export async function runTurn(
  env: Env,
  request: TurnRequest,
): Promise<TurnResult> {
  const label = await judgeMessage(env, request)
  const confidence = updateConfidence(request.confidence, label)

  const reply = await askGemini(env, {
    instructions: buildStudentInstructions({ ...request, confidence }),
    input: buildStudentInput(request),
  })
  if (!reply) throw new Error('Gemini returned no reply for the student')

  return { label, confidence, reply }
}
