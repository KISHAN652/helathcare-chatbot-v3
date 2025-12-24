'use server';
/**
 * @fileOverview A flow to generate a personalized health plan based on conversation history.
 *
 * - generatePersonalizedPlan - A function that creates a health plan.
 * - PersonalizedPlanInput - The input type for the function.
 * - PersonalizedPlanOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedPlanInputSchema = z.object({
  conversationHistory: z
    .array(z.object({role: z.enum(['user', 'assistant']), content: z.string()}))
    .describe('The history of the conversation to analyze for personalization.'),
});
export type PersonalizedPlanInput = z.infer<typeof PersonalizedPlanInputSchema>;

const PersonalizedPlanOutputSchema = z.object({
  weeklyRoutine: z.string().describe("A suggested weekly routine including activities for Monday to Sunday."),
  dietHints: z.string().describe("Several diet hints and tips."),
  sleepPattern: z.string().describe("Suggestions for improving sleep patterns."),
  waterIntake: z.string().describe("A recommendation for daily water intake, considering climate if mentioned."),
});
export type PersonalizedPlanOutput = z.infer<typeof PersonalizedPlanOutputSchema>;

export async function generatePersonalizedPlan(input: PersonalizedPlanInput): Promise<PersonalizedPlanOutput> {
  return generatePersonalizedPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedPlanPrompt',
  input: {
    schema: PersonalizedPlanInputSchema,
  },
  output: {
    schema: PersonalizedPlanOutputSchema,
  },
  prompt: `You are an expert health and wellness coach. Your task is to analyze the following conversation history and create a hyper-personalized health recommendation plan for the user.

The plan should be holistic and cover the following areas:
1.  **Weekly Routine**: Create a simple, actionable weekly schedule (Monday to Sunday) that includes suggestions for physical activity, mindfulness, or other healthy habits.
2.  **Diet Hints**: Provide 3-5 practical and easy-to-follow dietary suggestions.
3.  **Sleep Pattern Suggestions**: Offer advice to improve the user's sleep quality and schedule.
4.  **Water Intake**: Recommend a daily water intake goal. If the user has mentioned their location or climate, adjust the recommendation accordingly (e.g., more water for hot climates).

Use the details provided in the conversation history—such as user-mentioned symptoms, age, allergies, location, stress levels, and health goals—to make your recommendations as specific and relevant as possible.

Conversation History:
{{#each conversationHistory}}
  {{this.role}}: {{this.content}}
{{/each}}

Based on this conversation, generate the personalized health plan.`,
});

const generatePersonalizedPlanFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedPlanFlow',
    inputSchema: PersonalizedPlanInputSchema,
    outputSchema: PersonalizedPlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
