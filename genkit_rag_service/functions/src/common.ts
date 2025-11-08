/**
 * Shared Genkit instance
 * 
 * This file exports a single Genkit instance that all flows must use.
 * This ensures all flows are registered with the same instance and
 * appear in the Genkit UI.
 */

import { googleAI, vertexAI } from '@genkit-ai/google-genai';
import { Genkit, genkit } from 'genkit';

export const ai: Genkit = genkit({
    plugins: [vertexAI({ location: "us-central1" ,projectId:'gen-lang-client-0291573737',
        apiKey: process.env.VERTEX_EXPRESS_API_KEY
    })],
    model: vertexAI.model('gemini-2.5-flash'),
})
