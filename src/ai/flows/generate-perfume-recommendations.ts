
'use server';
/**
 * @fileOverview A Genkit flow for providing personalized perfume recommendations.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PerfumeSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  noteFamilies: z.array(z.string()),
  warmth: z.number(),
  freshness: z.number(),
  sweetness: z.number(),
  earthiness: z.number(),
});

const GeneratePerfumeRecommendationsInputSchema = z.object({
  userProfile: z.object({
    warmth: z.number(),
    freshness: z.number(),
    sweetness: z.number(),
    earthiness: z.number(),
  }),
  perfumeCatalog: z.array(PerfumeSchema),
});
export type GeneratePerfumeRecommendationsInput = z.infer<typeof GeneratePerfumeRecommendationsInputSchema>;

const GeneratePerfumeRecommendationsOutputSchema = z.object({
  recommendations: z.array(z.object({
    perfumeId: z.string(),
    perfumeName: z.string(),
    explanation: z.string(),
  })),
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
  prompt: `As a Maroma master perfumer, recommend 3-5 perfumes based on these preferences:
Warmth: {{{userProfile.warmth}}}, Freshness: {{{userProfile.freshness}}}, Sweetness: {{{userProfile.sweetness}}}, Earthiness: {{{userProfile.earthiness}}}

Catalog:
{{{perfumeCatalogJson}}}

Provide a concise explanation for each recommendation focusing on sensory alignment.`,
});

export async function generatePerfumeRecommendations(input: GeneratePerfumeRecommendationsInput): Promise<GeneratePerfumeRecommendationsOutput> {
  try {
    const {output} = await recommendationPrompt({
      userProfile: input.userProfile,
      perfumeCatalogJson: JSON.stringify(input.perfumeCatalog.slice(0, 15)), // Truncate for token efficiency
    });
    if (!output) throw new Error("No output from AI");
    return output;
  } catch (error) {
    console.error("Recommendation Lab Error:", error);
    // Robust Defensive Fallback: Map fallback results to actual catalog IDs to avoid duplicate images
    return {
      recommendations: input.perfumeCatalog.slice(0, 3).map((p, idx) => ({
        perfumeId: p.id,
        perfumeName: p.name,
        explanation: `This signature essence aligns with your preference for ${idx === 0 ? 'natural balance' : idx === 1 ? 'botanical depth' : 'sensory clarity'}.`
      }))
    };
  }
}
