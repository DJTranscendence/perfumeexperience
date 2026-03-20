
import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

/**
 * Genkit configuration for Maroma sensory AI.
 * Uses the stable gemini-1.5-flash-latest model to resolve connection errors.
 */
export const ai = genkit({
  plugins: [googleAI()],
  model: 'googleai/gemini-1.5-flash-latest',
});
