'use server';

import {
  generatePayloadFromPrompt,
  GeneratePayloadFromPromptInput,
} from '@/ai/flows/generate-payload-from-prompt';
import {
  summarizePayload,
  SummarizePayloadInput,
} from '@/ai/flows/summarize-payload';

export async function generateScript(prompt: string): Promise<string> {
  if (!prompt) {
    throw new Error('Prompt is required.');
  }
  const input: GeneratePayloadFromPromptInput = { prompt };
  try {
    const result = await generatePayloadFromPrompt(input);
    return result.payload;
  } catch (e) {
    console.error('Error generating script:', e);
    throw new Error('Failed to generate script due to an internal error.');
  }
}

export async function summarizeScript(payload: string): Promise<string> {
  if (!payload) {
    return 'Nothing to summarize.';
  }
  const input: SummarizePayloadInput = { payload };
  try {
    const result = await summarizePayload(input);
    return result.summary;
  } catch (e) {
    console.error('Error summarizing script:', e);
    throw new Error('Failed to summarize script due to an internal error.');
  }
}
