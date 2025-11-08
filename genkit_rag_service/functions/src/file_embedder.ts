/**
 * File Embedding Service
 * 
 * This flow handles file embedding and processing.
 * Uses the shared Genkit instance from common.ts
 */

import { onCallGenkit } from 'firebase-functions/https';
import { Action, GenerateResponse, genkit } from 'genkit';
import pdf from "pdf-parse";
import path from "path";
import { readFile } from "fs/promises";
import { chunk } from "llm-chunk";
import { vertexAI } from "@genkit-ai/vertexai";
import { ai } from './common';



const filePath = "assets/HR-POLICIES-1-1-1.pdf";


const vertexAIEmbedder = vertexAI.embedder('text-embedding-gecko-001');


// Define the file embedding flow
export const fileEmbeddingService: Action = ai.defineFlow({

    name: 'fileEmbeddingService',

}, async (input) => {


    const indexing = await ai.run('generateEmbeddings', async () => {


        // Extract from PDF file
        const pdfFile = path.resolve(filePath);
        const dataBuffer = await readFile(pdfFile);
        const data = await pdf(dataBuffer);

        // Splitting text into chunks
        const chunks = await chunk(data.text);

        for(const text in chunks){

        const embeddingChunk = await ai.embed({
            embedder:vertexAIEmbedder,
            content:text
        });
        console.log(" Embeding Chunk: --", embeddingChunk);

    }



    });







});

export const fileEmbeddingCall = onCallGenkit(
    {
        // secrets: [apiKey],
    },
    fileEmbeddingService,
);


