
import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

/**
 * Genkit configuration for Maroma sensory AI.
 * Uses the stable gemini-1.5-flash-latest model for profile analysis and recommendations.
 */
export const ai = genkit({
  plugins: [googleAI()],
  model: 'gemini-1.5-flash-latest',
});
