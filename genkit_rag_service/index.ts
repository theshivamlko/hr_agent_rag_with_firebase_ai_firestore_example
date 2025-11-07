import { googleAI } from '@genkit-ai/google-genai';
import dotenv  from 'dotenv';
import { Genkit, genkit, z } from 'genkit';


dotenv.config();


const ai: Genkit = genkit({
    plugins: [googleAI()],
    model: googleAI.model('gemini-2.5-flash', {
        temperature: 0.8,
    }),

})


const InputScheme = z.object({
  userQuery: z.string().describe('Question from the user to be answered based on context.'),
});




export const textGenerationService = ai.defineFlow({

    name: 'textGenerationService',
    inputSchema: InputScheme,



}, async (input) => {

    const systemPrompt = `Act as Helpful Assistant that answers questions based on the User Query
     
    `;

    console.log(" Input:", input);

    const output = await ai.generate({
        prompt: input.userQuery, system: systemPrompt
    })

    console.log(" Output:", output);

    return { output };

});



async function main() {

    const {output} = await textGenerationService({userQuery:'What is Genkit?'});
    console.log("Final Output:", output.message.content[0].text);

}

main().catch(console.error);
