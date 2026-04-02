'use server';
/**
 * @fileOverview A Genkit flow for generating emotional and personalized product descriptions.
 *
 * - generateProductDescription - A function that handles the product description generation process.
 * - GenerateProductDescriptionInput - The input type for the generateProductDescription function.
 * - GenerateProductDescriptionOutput - The return type for the generateProductDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProductDescriptionInputSchema = z.object({
  productName: z.string().describe('The name of the product (e.g., "My First Year Baby Journal").'),
  productType: z.string().describe('The type of product (e.g., "pregnancy journal", "baby memory book", "keepsake box").'),
  targetAudience: z.string().describe('The intended audience for the product (e.g., "new mothers", "expecting parents", "grandparents").'),
  keyFeatures: z.array(z.string()).describe('A list of unique selling points or features of the product (e.g., "acid-free paper", "space for photos", "milestone prompts").'),
  desiredTone: z.string().optional().describe('The desired emotional tone for the description (e.g., "heartfelt", "joyful", "sentimental", "modern"). If not specified, a heartfelt and sentimental tone related to motherhood and bonding will be used.'),
});
export type GenerateProductDescriptionInput = z.infer<typeof GenerateProductDescriptionInputSchema>;

const GenerateProductDescriptionOutputSchema = z.object({
  description: z.string().describe('The generated emotional and personalized product description.'),
});
export type GenerateProductDescriptionOutput = z.infer<typeof GenerateProductDescriptionOutputSchema>;

export async function generateProductDescription(input: GenerateProductDescriptionInput): Promise<GenerateProductDescriptionOutput> {
  return generateProductDescriptionFlow(input);
}

const generateProductDescriptionPrompt = ai.definePrompt({
  name: 'generateProductDescriptionPrompt',
  input: {schema: GenerateProductDescriptionInputSchema},
  output: {schema: GenerateProductDescriptionOutputSchema},
  prompt: `You are an expert copywriter specializing in creating emotional and personalized product descriptions for new mothers and parents, focusing on themes of motherhood, bonding, and cherishing memories.

Generate a compelling and heartfelt product description based on the following details:

Product Name: {{{productName}}}
Product Type: {{{productType}}}
Target Audience: {{{targetAudience}}}
Key Features: 
{{#each keyFeatures}}- {{{this}}}
{{/each}}

Desired Tone: {{{desiredTone}}}. If no desired tone is provided, adopt a deeply heartfelt, sentimental, and supportive tone that resonates with the journey of motherhood and family bonding.

Craft a description that highlights the emotional value of the product, making it irresistible to the target audience. Emphasize how the product helps capture precious moments and strengthens family bonds. Make sure the output is a clean, well-formatted paragraph or two, ready to be used as marketing copy.

Output ONLY the description in a JSON object with a single 'description' key.`,
});

const generateProductDescriptionFlow = ai.defineFlow(
  {
    name: 'generateProductDescriptionFlow',
    inputSchema: GenerateProductDescriptionInputSchema,
    outputSchema: GenerateProductDescriptionOutputSchema,
  },
  async input => {
    const {output} = await generateProductDescriptionPrompt(input);
    if (!output) {
      throw new Error('Failed to generate product description.');
    }
    return output;
  }
);
