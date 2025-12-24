'use server';

import { maintainConversationContext } from '@/ai/flows/maintain-conversation-context';
import { analyzeImage } from '@/ai/flows/analyze-image';
import { generatePersonalizedPlan } from '@/ai/flows/generate-personalized-plan';
import { textToSpeech } from '@/ai/flows/text-to-speech';
import type { Message } from '@/lib/types';

type ConversationHistoryItem = {
  role: 'user' | 'assistant';
  content: string;
};

export async function getAiResponse(
  history: Message[],
  language: 'en' | 'gu' | 'hi',
  isWomenHealthMode: boolean,
  answerLength: 'quick' | 'detailed' | 'expert',
  imageDataUri?: string
): Promise<{
  answer: string | null;
  riskLevel: 'green' | 'yellow' | 'red' | null;
  audioDataUri?: string | null;
  error: string | null;
}> {
  try {
    const lastMessage = history[history.length - 1];
    if (lastMessage?.role !== 'user') {
      throw new Error('Last message must be from the user.');
    }

    let responseText: string | null;
    let riskLevel: 'green' | 'yellow' | 'red' | null = 'green';

    if (imageDataUri) {
      const { analysis, error } = await analyzeImage({
        photoDataUri: imageDataUri,
        prompt: lastMessage.content,
      })
        .then(output => ({ analysis: output.analysis, error: null }))
        .catch(e => ({ analysis: null, error: e.message || 'Something went wrong.' }));

      if (error) {
        return { answer: null, riskLevel: null, error };
      }
      responseText = analysis;
      riskLevel = 'yellow'; // Default for images
    } else {
      const question = lastMessage.content;
      const conversationHistory: ConversationHistoryItem[] = history
        .slice(0, -1) // Exclude the current question from history for the prompt
        .map(msg => ({
          role: msg.role,
          content: msg.content,
        }));

      if (question === 'GENERATE_PERSONALIZED_PLAN') {
        if (history.length < 2) {
          responseText =
            "I need a bit more conversation to create a personalized plan for you. Let's chat about your health goals, and then I can generate a plan!";
          riskLevel = 'green';
        } else {
          const response = await generatePersonalizedPlan({ conversationHistory });
          responseText = `
Here is a personalized plan based on our conversation. Remember, this is a suggestion, and you should always consult with a healthcare professional.

### 📅 Your Weekly Routine
${response.weeklyRoutine}

### 🍎 Your Diet Hints
${response.dietHints}

### 😴 Sleep Pattern Suggestions
${response.sleepPattern}

### 💧 Water Intake
${response.waterIntake}
          `.trim();
          riskLevel = 'green';
        }
      } else {
        const systemPrompt = isWomenHealthMode
          ? "You are a helpful healthcare chatbot. Your goal is to provide accurate and helpful information, with a specialization in women's health. Prioritize topics like menstrual health, pregnancy, and menopause."
          : 'You are a helpful healthcare chatbot. Your goal is to provide accurate and helpful health-related information.';

        const response = await maintainConversationContext({
          question,
          conversationHistory,
          language,
          systemPrompt,
          answerLength,
        });

        if (!response.answer) {
          return {
            answer: null,
            riskLevel: 'yellow',
            error: 'I could not find an answer. Please try rephrasing your question.',
          };
        }
        responseText = response.answer;
        riskLevel = response.riskLevel || 'green';
      }
    }

    if (!responseText) {
      return { answer: null, riskLevel: null, error: 'Failed to get a response.' };
    }

    // Generate audio for the final response text
    const languageCodeMapping = {
      en: 'en-US',
      gu: 'gu-IN',
      hi: 'hi-IN',
    } as const;

    try {
      const audioResponse = await textToSpeech({
        text: responseText,
        language: languageCodeMapping[language],
      });
      return {
        answer: responseText,
        riskLevel,
        audioDataUri: audioResponse.audioDataUri,
        error: null,
      };
    } catch (audioError) {
      console.error('Error generating audio:', audioError);
      // Don't fail the whole request if audio fails, just return the text response
      return { answer: responseText, riskLevel, error: null };
    }
  } catch (error) {
    console.error('Error getting AI response:', error);
    return {
      answer: null,
      riskLevel: null,
      error: 'An unexpected error occurred. Please try again later.',
    };
  }
}
