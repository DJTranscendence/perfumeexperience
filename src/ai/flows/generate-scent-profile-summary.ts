
'use server';
/**
 * @fileOverview A Genkit flow for generating a concise, AI-generated summary of a user's unique fragrance profile.
 *
 * - generateScentProfileSummary - A function that handles the scent profile summary generation process.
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
  model: 'googleai/gemini-1.5-flash-latest',
  input: {schema: MaromaYouProfileInputSchema},
  output: {schema: ScentProfileSummaryOutputSchema},
  prompt: `As an expert perfumer and fragrance consultant for Maroma, your task is to analyze a user's scent preferences and generate a concise, engaging summary of their unique fragrance profile and personal perfume style.

Consider the following preferences (0-100):
- Warmth: {{{warmth}}}
- Freshness: {{{freshness}}}
- Sweetness: {{{sweetness}}}
- Earthiness: {{{earthiness}}}

Based on these preferences, craft a paragraph (2-3 sentences) that describes their ideal fragrance profile. Use evocative language that resonates with a luxury perfume brand. Avoid the word "sensual".`,
});

const generateScentProfileSummaryFlow = ai.defineFlow(
  {
    name: 'generateScentProfileSummaryFlow',
    inputSchema: MaromaYouProfileInputSchema,
    outputSchema: ScentProfileSummaryOutputSchema,
  },
  async input => {
    try {
      const {output} = await prompt(input);
      if (!output) throw new Error("No output generated from prompt");
      return output;
    } catch (error) {
      console.error("Genkit internal error:", error);
      throw error;
    }
  }
);

export async function generateScentProfileSummary(input: MaromaYouProfileInput): Promise<ScentProfileSummaryOutput> {
  try {
    return await generateScentProfileSummaryFlow(input);
  } catch (err) {
    console.error("Scent Profile Summary Flow Error:", err);
    throw new Error("Scent profile analysis currently unavailable. Please try again in a moment.");
  }
}
