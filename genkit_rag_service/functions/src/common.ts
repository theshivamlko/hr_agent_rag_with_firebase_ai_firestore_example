/**
 * Shared Genkit instance
 * 
 * This file exports a single Genkit instance that all flows must use.
 * This ensures all flows are registered with the same instance and
 * appear in the Genkit UI.
 */

import { googleAI } from '@genkit-ai/google-genai';
import { Genkit, genkit } from 'genkit';

export const ai: Genkit = genkit({
    plugins: [googleAI({
        apiKey: process.env.GEMINI_API_KEY
    })],
    model: googleAI.model('gemini-2.5-flash'),
})
