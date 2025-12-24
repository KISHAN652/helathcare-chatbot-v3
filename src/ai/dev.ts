import { config } from 'dotenv';
config();

import '@/ai/flows/maintain-conversation-context.ts';
import '@/ai/flows/answer-health-questions.ts';
import '@/ai/flows/analyze-image.ts';
import '@/ai/flows/generate-personalized-plan.ts';
import '@/ai/flows/text-to-speech.ts';
