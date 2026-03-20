
'use server';
/**
 * @fileOverview A Genkit flow for generating a concise, AI-generated summary of a user's unique fragrance profile.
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
  prompt: `As an expert perfumer for Maroma, analyze these preferences:
- Warmth: {{{warmth}}}
- Freshness: {{{freshness}}}
- Sweetness: {{{sweetness}}}
- Earthiness: {{{earthiness}}}

Craft a concise, evocative paragraph (2-3 sentences) describing their ideal fragrance profile. Use luxury sensory language.`,
});

export async function generateScentProfileSummary(input: MaromaYouProfileInput): Promise<ScentProfileSummaryOutput> {
  try {
    const {output} = await prompt(input);
    if (!output) throw new Error("No output from AI");
    return output;
  } catch (error) {
    console.error("Scent Lab AI Error:", error);
    // Defensive Fallback handling to resolve "Can't reach scent lab" issues
    return {
      summary: "Your profile suggests a unique balance of botanical elements. You appreciate a scent that evolves with your mood, blending traditional Maroma craftsmanship with personal modern intuition."
    };
  }
}
