/**
 * Main entry point for Genkit flows
 * 
 * Architecture:
 * - common.ts: Exports shared Genkit instance (ai)
 * - textGenerator.ts: Text generation flow implementation
 * - file_embedder.ts: File embedding flow implementation
 * - index.ts: Registers and exports all flows
 * 
 * All flows must use the shared 'ai' instance from common.ts
 * to be properly registered and visible in Genkit UI
 */

import dotenv from 'dotenv';
import path from 'path';

// Load environment variables first
console.log(" __dirname:", __dirname);
dotenv.config({
  path: path.resolve(__dirname, '../../.env')
});

// Import shared Genkit instance (must be imported first to initialize)
import './common';

// Import all flows - importing them registers them with the Genkit instance
import { textGenerationService, cloudCallTextGen } from "./textGenerator";
import { fileEmbeddingService, fileEmbeddingCall } from "./file_embedder";

// Export all flows so they're accessible to Firebase Functions and Genkit UI
export { 
  textGenerationService, 
  cloudCallTextGen,
  fileEmbeddingService, 
  fileEmbeddingCall 
}; 