import { DurableObject } from 'cloudflare:workers'

// One message uses two Gemini requests: one for the judge and one for the student.
const MESSAGES_PER_DAY = 100
const ONE_DAY = 24 * 60 * 60 * 1000

/** Counts one visitor's messages. Cloudflare keeps a separate counter for each. */
export class VisitorLimit extends DurableObject {
  /** Returns false if the visitor has used up their messages. */
  async countMessage(): Promise<boolean> {
    const count = (await this.ctx.storage.get<number>('count')) ?? 0
    if (count >= MESSAGES_PER_DAY) return false

    // The first message starts the day.
    if (count === 0) await this.ctx.storage.setAlarm(Date.now() + ONE_DAY)
    await this.ctx.storage.put('count', count + 1)
    return true
  }

  /** Runs a day after the first message and starts the count again. */
  async alarm(): Promise<void> {
    await this.ctx.storage.deleteAll()
  }
}
