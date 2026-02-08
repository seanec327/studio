'use server';

/**
 * @fileOverview Summarizes a Flipper Zero payload to quickly understand its function.
 *
 * - summarizePayload - Summarizes the given payload.
 * - SummarizePayloadInput - Input schema for the summarizePayload function.
 * - SummarizePayloadOutput - Output schema for the summarizePayload function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizePayloadInputSchema = z.object({
  payload: z
    .string()
    .describe('The Flipper Zero payload content as a string.'),
});
export type SummarizePayloadInput = z.infer<typeof SummarizePayloadInputSchema>;

const SummarizePayloadOutputSchema = z.object({
  summary: z
    .string()
    .describe('A short summary of what the Flipper Zero payload does.'),
});
export type SummarizePayloadOutput = z.infer<typeof SummarizePayloadOutputSchema>;

export async function summarizePayload(input: SummarizePayloadInput): Promise<SummarizePayloadOutput> {
  return summarizePayloadFlow(input);
}

const summarizePayloadPrompt = ai.definePrompt({
  name: 'summarizePayloadPrompt',
  input: {schema: SummarizePayloadInputSchema},
  output: {schema: SummarizePayloadOutputSchema},
  prompt: `You are an cybersecurity expert specializing in reverse engineering Flipper Zero payloads.

  Summarize the following Flipper Zero payload in a concise manner, explaining its functionality and potential impact.

  Payload:
  {{payload}}`,
});

const summarizePayloadFlow = ai.defineFlow(
  {
    name: 'summarizePayloadFlow',
    inputSchema: SummarizePayloadInputSchema,
    outputSchema: SummarizePayloadOutputSchema,
  },
  async input => {
    const {output} = await summarizePayloadPrompt(input);
    return output!;
  }
);
