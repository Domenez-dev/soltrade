// Every AI feature goes through this file. Demo: no model is called, answers come
// from the rules in src/ai/. See BACKEND.md for the real version.
import { reply } from '../ai/engine.js'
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
// TODO: placeholder, every request is read as a search for tomatoes.
export async function interpretRequest(_text: string): Promise<SearchIntent> {
  return { type: 'produit', query: 'tomate' }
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
