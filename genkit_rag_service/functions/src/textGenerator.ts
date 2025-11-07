/**
 * Text Generation Service
 * 
 * This flow generates text responses based on user queries.
 * Uses the shared Genkit instance from common.ts
 */

import { onCallGenkit } from 'firebase-functions/https';
import { ai } from './common';
import { Action, GenerateResponse, z } from 'genkit';

// Input schema for the flow
const InputScheme = z.object({
  userQuery: z.string().describe('Question from the user to be answered based on context.'),
});

// Define the text generation flow
export const textGenerationService: Action = ai.defineFlow({

    name: 'textGenerationService',
    inputSchema: InputScheme,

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

// Cloud Function wrapper for textGenerationService
export const cloudCallTextGen = onCallGenkit(
  {
    // secrets: [apiKey],
  },
  textGenerationService,
);


// async function main() {

//     const {output} = await textGenerationService({userQuery:'What is Genkit?'});
//     console.log("Final Output:", output.message.content[0].text);

// }

// main().catch(console.error);


