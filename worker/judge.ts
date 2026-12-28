import { LABELS, type Label } from '../src/game/beliefs.ts'
import type { TurnRequest } from '../src/game/messages.ts'
import { type Env, askGemini } from './gemini.ts'
import { buildJudgeInput, buildJudgeInstructions } from './judgePrompt.ts'

const LABEL_SCHEMA = {
  type: 'object',
  properties: { label: { type: 'string', enum: LABELS } },
  required: ['label'],
}

/** Reads the judge's JSON. Anything invalid counts as `vague_or_off_topic`. */
export function parseLabel(json: string): Label {
  try {
    const answer: unknown = JSON.parse(json)
    if (typeof answer === 'object' && answer !== null && 'label' in answer) {
      const label = LABELS.find((known) => known === answer.label)
      if (label) return label
    }
  } catch {
    // Not JSON, so fall through to the safe label.
  }
  return 'vague_or_off_topic'
}

/** Asks the LLM to label the player's latest message. */
export async function judgeMessage(
  env: Env,
  { misconceptionId, messages }: Pick<TurnRequest, 'misconceptionId' | 'messages'>,
): Promise<Label> {
  const answer = await askGemini(env, {
    instructions: buildJudgeInstructions(misconceptionId),
    input: buildJudgeInput(messages),
    jsonSchema: LABEL_SCHEMA,
  })
  return parseLabel(answer)
}
