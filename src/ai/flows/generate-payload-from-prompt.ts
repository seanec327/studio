// src/ai/flows/generate-payload-from-prompt.ts
'use server';
/**
 * @fileOverview Generates a Flipper Zero payload from a text prompt.
 *
 * - generatePayloadFromPrompt - A function that generates a Flipper Zero payload based on the provided prompt.
 * - GeneratePayloadFromPromptInput - The input type for the generatePayloadFromPrompt function.
 * - GeneratePayloadFromPromptOutput - The return type for the generatePayloadFromPrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePayloadFromPromptInputSchema = z.object({
  prompt: z.string().describe('A description of the desired Flipper Zero payload.'),
});
export type GeneratePayloadFromPromptInput = z.infer<typeof GeneratePayloadFromPromptInputSchema>;

const GeneratePayloadFromPromptOutputSchema = z.object({
  payload: z.string().describe('The generated Flipper Zero payload code.'),
});
export type GeneratePayloadFromPromptOutput = z.infer<typeof GeneratePayloadFromPromptOutputSchema>;

export async function generatePayloadFromPrompt(input: GeneratePayloadFromPromptInput): Promise<GeneratePayloadFromPromptOutput> {
  return generatePayloadFromPromptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePayloadFromPromptPrompt',
  input: {schema: GeneratePayloadFromPromptInputSchema},
  output: {schema: GeneratePayloadFromPromptOutputSchema},
  prompt: `You are an expert in generating Flipper Zero payloads. Generate a Flipper Zero payload based on the following description: {{{prompt}}}.  The payload should be complete and ready to be executed on a Flipper Zero device.
`,
});

const generatePayloadFromPromptFlow = ai.defineFlow(
  {
    name: 'generatePayloadFromPromptFlow',
    inputSchema: GeneratePayloadFromPromptInputSchema,
    outputSchema: GeneratePayloadFromPromptOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
