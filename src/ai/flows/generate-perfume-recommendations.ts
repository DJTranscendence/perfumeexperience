
'use server';
/**
 * @fileOverview A Genkit flow for providing personalized perfume recommendations based on a user's scent profile.
 *
 * - generatePerfumeRecommendations - A function that handles the perfume recommendation process.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

/**
 * Represents a single perfume in the catalog with numeric DNA values.
 */
const PerfumeSchema = z.object({
  id: z.string().describe('Unique identifier for the perfume.'),
  name: z.string().describe('Name of the perfume.'),
  description: z.string().describe('Detailed description of the perfume.'),
  noteFamilies: z.array(z.string()).describe('Main scent families (e.g., Floral, Citrus, Woody).'),
  warmth: z.number().describe('Numeric warmth value (0-100).'),
  freshness: z.number().describe('Numeric freshness value (0-100).'),
  sweetness: z.number().describe('Numeric sweetness value (0-100).'),
  earthiness: z.number().describe('Numeric earthiness value (0-100).'),
});

const GeneratePerfumeRecommendationsInputSchema = z.object({
  userProfile: z.object({
    warmth: z.number().min(0).max(100).describe('User preference for warmth (0-100).'),
    freshness: z.number().min(0).max(100).describe('User preference for freshness (0-100).'),
    sweetness: z.number().min(0).max(100).describe('User preference for sweetness (0-100).'),
    earthiness: z.number().min(0).max(100).describe('User preference for earthiness (0-100).'),
  }).describe('The user\'s personalized Maroma YOU scent profile.'),
  perfumeCatalog: z.array(PerfumeSchema).describe('The catalog of available Maroma perfumes.'),
});
export type GeneratePerfumeRecommendationsInput = z.infer<typeof GeneratePerfumeRecommendationsInputSchema>;

const PerfumeRecommendationOutputSchema = z.object({
  perfumeId: z.string().describe('The ID of the recommended perfume.'),
  perfumeName: z.string().describe('The name of the recommended perfume.'),
  explanation: z.string().describe('A brief (2-3 sentences) AI-generated explanation of why this perfume matches the user\'s scent profile.'),
});

const GeneratePerfumeRecommendationsOutputSchema = z.object({
  recommendations: z.array(PerfumeRecommendationOutputSchema).describe('A list of 3 to 5 personalized perfume recommendations.'),
});
export type GeneratePerfumeRecommendationsOutput = z.infer<typeof GeneratePerfumeRecommendationsOutputSchema>;

const recommendationPrompt = ai.definePrompt({
  name: 'maromaPerfumeRecommendationPrompt',
  input: {
    schema: z.object({
      userProfile: GeneratePerfumeRecommendationsInputSchema.shape.userProfile,
      perfumeCatalogJson: z.string().describe('A JSON string representation of the perfume catalog.'),
    }),
  },
  output: { schema: GeneratePerfumeRecommendationsOutputSchema },
  prompt: `You are an AI-powered expert perfumer for Maroma. Your goal is to help users discover perfumes perfectly suited to their individual scent profile.

Below is the user's "Maroma YOU" scent profile:
- Warmth: {{{userProfile.warmth}}}
- Freshness: {{{userProfile.freshness}}}
- Sweetness: {{{userProfile.sweetness}}}
- Earthiness: {{{userProfile.earthiness}}}

Here is the catalog of available Maroma perfumes with their specific numeric profile values:
{{{perfumeCatalogJson}}}

Perform a mathematical and artistic analysis. Recommend 3 to 5 perfumes that are the closest matches to the user's profile values. Provide a 'perfumeId', 'perfumeName', and a concise 'explanation' (2-3 sentences) detailing why the perfume's specific warmth, freshness, sweetness, and earthiness levels align with the user's preferences. Focus on the numeric alignment and the emotional resonance.`,
});

const generatePerfumeRecommendationsFlow = ai.defineFlow(
  {
    name: 'generatePerfumeRecommendationsFlow',
    inputSchema: GeneratePerfumeRecommendationsInputSchema,
    outputSchema: GeneratePerfumeRecommendationsOutputSchema,
  },
  async (input) => {
    const perfumeCatalogJson = JSON.stringify(input.perfumeCatalog);

    const {output} = await recommendationPrompt({
      userProfile: input.userProfile,
      perfumeCatalogJson: perfumeCatalogJson,
    });
    return output!;
  },
);

export async function generatePerfumeRecommendations(input: GeneratePerfumeRecommendationsInput): Promise<GeneratePerfumeRecommendationsOutput> {
  try {
    return await generatePerfumeRecommendationsFlow(input);
  } catch (err) {
    console.error("Gemini error in generatePerfumeRecommendations:", err);
    throw new Error("Master perfumer consultation unavailable. Please try again later.");
  }
}
