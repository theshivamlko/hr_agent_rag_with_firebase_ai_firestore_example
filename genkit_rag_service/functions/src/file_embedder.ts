import { googleAI } from '@genkit-ai/google-genai';
// import dotenv  from 'dotenv';
import { Action, GenerateResponse, Genkit, genkit, z } from 'genkit';
import { defineSecret } from 'firebase-functions/params';
import {  onCallGenkit } from 'firebase-functions/https';
import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf"


const hrPolicyFilePath = "../assets/HR-POLICIES-1-1-1.pdf"

const loader = new PDFLoader(hrPolicyFilePath)


const ai: Genkit = genkit({
    plugins: [googleAI()],
    model: googleAI.model('gemini-2.5-flash', {
        temperature: 0.8,
    }),

})




export const fileEmbeddingService :Action= ai.defineFlow({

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


