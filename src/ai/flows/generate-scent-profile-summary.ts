
'use server';
/**
 * @fileOverview A Genkit flow for generating a concise, AI-generated summary of a user's unique fragrance profile based on their Maroma YOU scent preferences.
 *
 * - generateScentProfileSummary - A function that handles the scent profile summary generation process.
 * - MaromaYouProfileInput - The input type for the generateScentProfileSummary function.
 * - ScentProfileSummaryOutput - The return type for the generateScentProfileSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MaromaYouProfileInputSchema = z.object({
  warmth: z.number().min(0).max(100).describe('User preference for warmth (0-100).'),
  freshness: z.number().min(0).max(100).describe('User preference for freshness (0-100).'),
  sweetness: z.number().min(0).max(100).describe('User preference for sweetness (0-100).'),
  earthiness: z.number().min(0).max(100).describe('User preference for earthiness (0-100).'),
});
export type MaromaYouProfileInput = z.infer<typeof MaromaYouProfileInputSchema>;

const ScentProfileSummaryOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the user\'s fragrance profile and personal perfume style.'),
});
export type ScentProfileSummaryOutput = z.infer<typeof ScentProfileSummaryOutputSchema>;

const prompt = ai.definePrompt({
  name: 'scentProfileSummaryPrompt',
  input: {schema: MaromaYouProfileInputSchema},
  output: {schema: ScentProfileSummaryOutputSchema},
  prompt: `As an expert perfumer and fragrance consultant for Maroma, your task is to analyze a user's scent preferences and generate a concise, engaging summary of their unique fragrance profile and personal perfume style.

Consider the following preferences, where values range from 0 (lowest) to 100 (highest):
- Warmth: {{{warmth}}}
- Freshness: {{{freshness}}}
- Sweetness: {{{sweetness}}}
- Earthiness: {{{earthiness}}}

Based on these preferences, craft a paragraph that describes their ideal fragrance profile. Focus on the overall impression and the balance of these elements, using evocative language that resonates with a luxury perfume brand. Avoid simply restating the numbers. Do not use the word "sensual" in your output. The summary should be concise, ideally 2-3 sentences.`,
});

const generateScentProfileSummaryFlow = ai.defineFlow(
  {
    name: 'generateScentProfileSummaryFlow',
    inputSchema: MaromaYouProfileInputSchema,
    outputSchema: ScentProfileSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

export async function generateScentProfileSummary(input: MaromaYouProfileInput): Promise<ScentProfileSummaryOutput> {
  try {
    return await generateScentProfileSummaryFlow(input);
  } catch (err) {
    console.error("Gemini error in generateScentProfileSummary:", err);
    throw new Error("Scent profile analysis currently unavailable. Please try again in a moment.");
  }
}
