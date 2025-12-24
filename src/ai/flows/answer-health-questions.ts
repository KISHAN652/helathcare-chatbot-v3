'use server';

/**
 * @fileOverview Answers health-related questions using the Gemini API.
 *
 * - answerHealthQuestion - A function that answers a health-related question.
 * - AnswerHealthQuestionInput - The input type for the answerHealthQuestion function.
 * - AnswerHealthQuestionOutput - The return type for the answerHealthQuestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerHealthQuestionInputSchema = z.object({
  question: z.string().describe('The health-related question to answer.'),
  conversationHistory: z.array(z.object({
    role: z.enum(['user', 'assistant']),
    content: z.string(),
  })).optional().describe('The conversation history to maintain context.'),
});
export type AnswerHealthQuestionInput = z.infer<typeof AnswerHealthQuestionInputSchema>;

const AnswerHealthQuestionOutputSchema = z.object({
  answer: z.string().describe('The answer to the health-related question.'),
});
export type AnswerHealthQuestionOutput = z.infer<typeof AnswerHealthQuestionOutputSchema>;

export async function answerHealthQuestion(input: AnswerHealthQuestionInput): Promise<AnswerHealthQuestionOutput> {
  return answerHealthQuestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'answerHealthQuestionPrompt',
  input: {schema: AnswerHealthQuestionInputSchema},
  output: {schema: AnswerHealthQuestionOutputSchema},
  prompt: `You are a healthcare chatbot that answers users\' questions on health-related topics using the Gemini API.

  {% if conversationHistory %}
  Here\'s the previous conversation history:
  {% each conversationHistory %}
  {{this.role}}: {{this.content}}
  {% endeach %}
  {% endif %}

  Question: {{{question}}}
  Answer:`, 
});

const answerHealthQuestionFlow = ai.defineFlow(
  {
    name: 'answerHealthQuestionFlow',
    inputSchema: AnswerHealthQuestionInputSchema,
    outputSchema: AnswerHealthQuestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
