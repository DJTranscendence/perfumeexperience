'use server';
/**
 * @fileOverview A Genkit flow for providing personalized perfume recommendations based on a user's scent profile.
 *
 * - generatePerfumeRecommendations - A function that handles the perfume recommendation process.
 * - GeneratePerfumeRecommendationsInput - The input type for the generatePerfumeRecommendations function.
 * - GeneratePerfumeRecommendationsOutput - The return type for the generatePerfumeRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

/**
 * Represents a single perfume in the catalog.
 */
const PerfumeSchema = z.object({
  id: z.string().describe('Unique identifier for the perfume.'),
  name: z.string().describe('Name of the perfume.'),
  description: z.string().describe('Detailed description of the perfume.'),
  noteFamilies: z.array(z.string()).describe('Main scent families (e.g., Floral, Citrus, Woody).'),
  mood: z.array(z.string()).describe('Associated moods.'),
  season: z.array(z.string()).describe('Best suited seasons.'),
  occasion: z.array(z.string()).describe('Best suited occasions.'),
  topNotes: z.array(z.string()).describe('Top scent notes.'),
  heartNotes: z.array(z.string()).describe('Heart scent notes.'),
  baseNotes: z.array(z.string()).describe('Base scent notes.'),
});

/**
 * Defines the input for the perfume recommendation flow.
 */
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

/**
 * Defines the output for a single perfume recommendation.
 */
const PerfumeRecommendationOutputSchema = z.object({
  perfumeId: z.string().describe('The ID of the recommended perfume, matching an ID from the provided catalog.'),
  perfumeName: z.string().describe('The name of the recommended perfume.'),
  explanation: z.string().describe('A brief (2-3 sentences) AI-generated explanation of why this perfume matches the user\'s scent profile.'),
});

/**
 * Defines the overall output structure for the perfume recommendation flow.
 */
const GeneratePerfumeRecommendationsOutputSchema = z.object({
  recommendations: z.array(PerfumeRecommendationOutputSchema).describe('A list of 3 to 5 personalized perfume recommendations.'),
});
export type GeneratePerfumeRecommendationsOutput = z.infer<typeof GeneratePerfumeRecommendationsOutputSchema>;

/**
 * Wrapper function to call the Genkit flow for perfume recommendations.
 * @param input The user's scent profile and the perfume catalog.
 * @returns A list of recommended perfumes with explanations.
 */
export async function generatePerfumeRecommendations(input: GeneratePerfumeRecommendationsInput): Promise<GeneratePerfumeRecommendationsOutput> {
  return generatePerfumeRecommendationsFlow(input);
}

/**
 * Defines the prompt for the perfume recommendation AI model.
 */
const recommendationPrompt = ai.definePrompt({
  name: 'maromaPerfumeRecommendationPrompt',
  input: {
    schema: z.object({
      userProfile: GeneratePerfumeRecommendationsInputSchema.shape.userProfile,
      perfumeCatalogJson: z.string().describe('A JSON string representation of the perfume catalog.'),
    }),
  },
  output: { schema: GeneratePerfumeRecommendationsOutputSchema },
  prompt: `You are an AI-powered expert perfumer for Maroma, specializing in personalized fragrance recommendations. Your goal is to help users discover perfumes perfectly suited to their individual scent preferences.

Below is the user's "Maroma YOU" scent profile. A higher number means a stronger preference for that attribute.

User Scent Profile:
- Warmth: {{{userProfile.warmth}}}
- Freshness: {{{userProfile.freshness}}}
- Sweetness: {{{userProfile.sweetness}}}
- Earthiness: {{{userProfile.earthiness}}}

Here is the catalog of available Maroma perfumes, provided as a JSON array. Each perfume object contains detailed information including its ID, name, description, note families, moods, seasons, occasions, top, heart, and base notes.

Perfume Catalog JSON:
{{{perfumeCatalogJson}}}

Based on the user's scent profile and the available catalog, recommend 3 to 5 perfumes that are the best matches. For each recommended perfume, you must provide its 'perfumeId' (matching an ID from the catalog), its 'perfumeName', and a concise, compelling 'explanation' (2-3 sentences) detailing *why* it is an excellent match for the user's specific preferences. Your explanation should refer directly to the user's warmth, freshness, sweetness, and earthiness levels and how the perfume's characteristics align with them.

Strictly adhere to the following JSON output format:`,
});

/**
 * Defines the Genkit flow for generating perfume recommendations.
 */
const generatePerfumeRecommendationsFlow = ai.defineFlow(
  {
    name: 'generatePerfumeRecommendationsFlow',
    inputSchema: GeneratePerfumeRecommendationsInputSchema,
    outputSchema: GeneratePerfumeRecommendationsOutputSchema,
  },
  async (input) => {
    // Stringify the perfume catalog to pass it as a single string to the prompt.
    const perfumeCatalogJson = JSON.stringify(input.perfumeCatalog);

    const {output} = await recommendationPrompt({
      userProfile: input.userProfile,
      perfumeCatalogJson: perfumeCatalogJson,
    });
    return output!;
  },
);
