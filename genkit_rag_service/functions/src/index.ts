

import { googleAI } from '@genkit-ai/google-genai';
import { GenerateResponse, Genkit, genkit,Action,Part,z } from 'genkit';
import { onCallGenkit } from 'firebase-functions/https';
import { defineSecret } from 'firebase-functions/params';

import * as dotenv from 'dotenv';
import * as path from 'path';

const googleAIapiKey = defineSecret("GEMINI_API_KEY");

// Load environment variables first
// console.log(" __dirname:", __dirname);
dotenv.config({
  path: path.resolve(__dirname, '../../.env')
});

// Export the shared Genkit instance that all flows will use
export const ai: Genkit = genkit({
    plugins: [googleAI()],
    model: googleAI.model('gemini-2.5-flash-image'),
});




// Input schema for the flow
const inputSchema = z.object({
  userImage: z.string().describe('Image in base64 format to be modified'),
});

// Output schema for the flow
const outputSchema = z.object({
  output: z.string().describe('Image in base64 format'),
});


// Define the text generation flow
export const imageGenerationService: Action = ai.defineFlow({

  name: 'imageGenerationService',
  inputSchema: inputSchema,
  outputSchema: outputSchema

}, async (input) => {

  const systemPrompt = `Act as Helpful Assistant that create awesome images based on the User Image`;

  const imagePrompt = `

 Convert the first photo into an epic 3D anime-style action scene. The person jumps as if breaking through a sheet of glass mid-air jumping outside of building from a window, dramatic dynamic pose, hair and clothes trailing in the motion. 
    Use a rich Blue-Green color palette throughout the entire image. The environment is a dimly lit building view , no neon lights, just ambient warm lighting casting soft reflections. 
    Behind the figure is a reflection on window of city-skyscraper  showing a  skyline glowing softly in blue and teal hues. The broken glass shards float around them, mirror-like reflections of the figure visible in the shards. Render in ultra-high-definition, DSLR-style photo realistic artwork with strong depth, lens-flare, subtle motion blur on the glass shards, and crisp focus on the face and action pose. Emphasize glassy reflection effects in the shards and correct lighting so the figure stands out sharply from the background. 

    Change cloth and looks of person to look cool,

    [Use user image as reference for face / body shape / outfit].
 
    
    `;

  const prompt: Part[] = [
    {
      media: { url: `data:image/png;base64,${input.userImage}` },
    },
    {
      text: imagePrompt,
    },
  ];


  const output: GenerateResponse = await ai.generate({
    prompt: prompt, system: systemPrompt
  })


  // Extract the generated image from the response
  const generatedImage = output.media?.url || output.text || '';

  return { output: generatedImage };

});



// Cloud Function wrapper for imageGenerationService
export const cloudCallImageGen = onCallGenkit(
  {
    secrets: [googleAIapiKey],
  },
  imageGenerationService,
);

