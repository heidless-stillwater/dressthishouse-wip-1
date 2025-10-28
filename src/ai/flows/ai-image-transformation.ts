'use server';

/**
 * @fileOverview Transforms an image according to the specified interior design style, furniture options, and color schemes.
 *
 * - aiImageTransformation - A function that handles the AI image transformation process.
 * - AiImageTransformationInput - The input type for the aiImageTransformation function.
 * - AiImageTransformationOutput - The return type for the aiImageTransformation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiImageTransformationInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a room to transform, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  interiorStyle: z
    .string()
    .describe('The desired interior design style (e.g., modern, minimalist, rustic).'),
  furnitureOptions: z
    .string()
    .describe('Specific furniture replacement or removal requests.'),
  colorScheme: z
    .string()
    .describe('The desired color scheme for the transformed image.'),
});
export type AiImageTransformationInput = z.infer<typeof AiImageTransformationInputSchema>;

const AiImageTransformationOutputSchema = z.object({
  transformedPhotoDataUri: z
    .string()
    .describe('The transformed photo, as a data URI.'),
});
export type AiImageTransformationOutput = z.infer<typeof AiImageTransformationOutputSchema>;

export async function aiImageTransformation(
  input: AiImageTransformationInput
): Promise<AiImageTransformationOutput> {
  return aiImageTransformationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiImageTransformationPrompt',
  input: {schema: AiImageTransformationInputSchema},
  output: {schema: AiImageTransformationOutputSchema},
  prompt: `You are an AI-powered interior design assistant. Transform the provided image according to the specified style, furniture options, and color scheme.\n\nOriginal Photo: {{media url=photoDataUri}}\n\nInterior Style: {{{interiorStyle}}}\nFurniture Options: {{{furnitureOptions}}}\nColor Scheme: {{{colorScheme}}}\n\nCreate a transformed image that reflects these changes. Return the transformed image as a data URI in the transformedPhotoDataUri field. Focus on making realistic and visually appealing transformations.`,
});

const aiImageTransformationFlow = ai.defineFlow(
  {
    name: 'aiImageTransformationFlow',
    inputSchema: AiImageTransformationInputSchema,
    outputSchema: AiImageTransformationOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/gemini-2.5-flash-image-preview',
      prompt: [
        {media: {url: input.photoDataUri}},
        {
          text: `Transform this image. Apply the following interior style: ${input.interiorStyle}. Consider these furniture options: ${input.furnitureOptions}. Use this color scheme: ${input.colorScheme}.`,
        },
      ],
      config: {
        responseModalities: ['TEXT', 'IMAGE'],
      },
    });
    return {transformedPhotoDataUri: media!.url};
  }
);
