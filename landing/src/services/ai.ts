// Every AI feature goes through this file. Demo: no model is called, answers come
// from the rules in src/ai/. See BACKEND.md for the real version.
import { interpret, reply } from '../ai/engine.js'
import { vendorAutoReply } from '../ai/smart.js'
import type { AssistantReply, QuoteRequest, SearchIntent } from '../data/types.ts'

export {
  providersForProduct,
  recommendProducts,
  similarProducts,
  summarizeNews,
  summarizeProduct,
  summarizeProvider,
  summarizeRequests,
} from '../ai/smart.js'

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/** Landing search bar: plain words → marketplace search. */
export async function interpretRequest(text: string): Promise<SearchIntent> {
  await wait(700)
  return interpret(text) as SearchIntent
}

/** Floating assistant. */
export async function askAssistant(question: string, context: 'market' | 'landing'): Promise<AssistantReply> {
  await wait(450)
  return reply(question, context) as AssistantReply
}

/** First answer sent on behalf of the vendor when a request arrives. */
export async function draftVendorReply(request: QuoteRequest): Promise<string> {
  await wait(900)
  return vendorAutoReply(request)
}
