
'use server';
/**
 * @fileOverview A Genkit flow for providing personalized perfume recommendations.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PerfumeSchema = z.object({
  id: z.string().describe('Unique identifier for the perfume.'),
  name: z.string().describe('Name of the perfume.'),
  description: z.string().describe('Detailed description of the perfume.'),
  noteFamilies: z.array(z.string()).describe('Main scent families.'),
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
  explanation: z.string().describe('A brief (2-3 sentences) AI-generated explanation.'),
});

const GeneratePerfumeRecommendationsOutputSchema = z.object({
  recommendations: z.array(PerfumeRecommendationOutputSchema).describe('A list of 3 to 5 personalized perfume recommendations.'),
});
export type GeneratePerfumeRecommendationsOutput = z.infer<typeof GeneratePerfumeRecommendationsOutputSchema>;

const recommendationPrompt = ai.definePrompt({
  name: 'maromaPerfumeRecommendationPrompt',
  model: 'googleai/gemini-1.5-flash-latest',
  input: {
    schema: z.object({
      userProfile: GeneratePerfumeRecommendationsInputSchema.shape.userProfile,
      perfumeCatalogJson: z.string(),
    }),
  },
  output: { schema: GeneratePerfumeRecommendationsOutputSchema },
  prompt: `You are an AI-powered expert perfumer for Maroma. Recommend 3 to 5 perfumes that are the closest matches to the user's profile:
- Warmth: {{{userProfile.warmth}}}
- Freshness: {{{userProfile.freshness}}}
- Sweetness: {{{userProfile.sweetness}}}
- Earthiness: {{{userProfile.earthiness}}}

Catalog:
{{{perfumeCatalogJson}}}

Provide a concise explanation for each recommendation focusing on the numeric and emotional alignment.`,
});

const generatePerfumeRecommendationsFlow = ai.defineFlow(
  {
    name: 'generatePerfumeRecommendationsFlow',
    inputSchema: GeneratePerfumeRecommendationsInputSchema,
    outputSchema: GeneratePerfumeRecommendationsOutputSchema,
  },
  async (input) => {
    try {
      const {output} = await recommendationPrompt({
        userProfile: input.userProfile,
        perfumeCatalogJson: JSON.stringify(input.perfumeCatalog),
      });
      if (!output) throw new Error("No recommendations generated");
      return output;
    } catch (error) {
      console.error("Genkit internal error in recommendations:", error);
      throw error;
    }
  },
);

export async function generatePerfumeRecommendations(input: GeneratePerfumeRecommendationsInput): Promise<GeneratePerfumeRecommendationsOutput> {
  try {
    return await generatePerfumeRecommendationsFlow(input);
  } catch (err) {
    console.error("Perfume Recommendations Flow Error:", err);
    throw new Error("Master perfumer consultation unavailable. Please try again later.");
  }
}
