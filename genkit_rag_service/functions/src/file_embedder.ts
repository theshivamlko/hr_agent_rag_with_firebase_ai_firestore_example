/**
 * File Embedding Service
 * 
 * This flow handles file embedding and processing.
 * Uses the shared Genkit instance from common.ts
 */

import { onCallGenkit } from 'firebase-functions/https';
import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { Action, GenerateResponse } from 'genkit';
import { ai } from './common';

const hrPolicyFilePath = "../assets/HR-POLICIES-1-1-1.pdf";
const loader = new PDFLoader(hrPolicyFilePath);

// Define the file embedding flow
export const fileEmbeddingService: Action = ai.defineFlow({

    name: 'fileEmbeddingService',

}, async (input) => {

    const systemPrompt = `Act as Helpful Assistant that answers questions based on the User Query
     
    `;

    console.log(" Input:", input);

    const menu = await ai.run('retrieve-daily-menu', async (): Promise<number> => {
       
      return 2+100;

    });

    const output:GenerateResponse = await ai.generate({
        prompt: input.userQuery, system: systemPrompt
    })

    console.log(" Output:", output);

    return { output };

});

export const fileEmbeddingCall = onCallGenkit(
  {
    // secrets: [apiKey],
  },
  fileEmbeddingService,
);


