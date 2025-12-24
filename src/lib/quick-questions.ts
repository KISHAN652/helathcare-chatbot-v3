import { BrainCircuit, Heart, Dumbbell, Apple, Activity, ShieldQuestion, Baby, Droplets, Zap, PersonStanding, FileText, Sun, Moon, Wind } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type QuickQuestion = {
  title: string;
  prompt: string;
  icon: LucideIcon;
  gradient: string;
};

export const quickQuestions: QuickQuestion[] = [
  {
    title: 'Heart Health',
    prompt: 'Tell me about Heart Health',
    icon: Heart,
    gradient: 'bg-gradient-to-br from-pink-500 to-red-500',
  },
  {
    title: 'Mental Health',
    prompt: 'Tell me about Mental Health',
    icon: BrainCircuit,
    gradient: 'bg-gradient-to-br from-purple-500 to-indigo-500',
  },
  {
    title: 'Nutrition',
    prompt: 'What are some healthy eating tips?',
    icon: Apple,
    gradient: 'bg-gradient-to-br from-green-500 to-emerald-500',
  },
  {
    title: 'Fitness',
    prompt: 'How can I start a fitness routine?',
    icon: Dumbbell,
    gradient: 'bg-gradient-to-br from-sky-500 to-blue-500',
  },
  {
    title: 'Summer Care',
    prompt: 'What are some health tips for the summer season?',
    icon: Sun,
    gradient: 'bg-gradient-to-br from-yellow-400 to-orange-500',
  },
  {
    title: 'Winter Wellness',
    prompt: 'How can I stay healthy during winter?',
    icon: Moon,
    gradient: 'bg-gradient-to-br from-blue-300 to-blue-500',
  },
  {
    title: 'Monsoon Health',
    prompt: 'What precautions should I take during the monsoon season?',
    icon: Wind,
    gradient: 'bg-gradient-to-br from-gray-400 to-gray-600',
  },
  {
    title: 'Generate My Plan',
    prompt: 'GENERATE_PERSONALIZED_PLAN',
    icon: FileText,
    gradient: 'bg-gradient-to-br from-blue-600 to-violet-600',
  },
];


export const womensQuickQuestions: QuickQuestion[] = [
  {
    title: 'Pregnancy',
    prompt: 'What are common symptoms during the first trimester of pregnancy?',
    icon: Baby,
    gradient: 'bg-gradient-to-br from-pink-400 to-rose-400',
  },
  {
    title: 'Menstrual Cycle',
    prompt: 'How can I relieve menstrual cramps?',
    icon: Droplets,
    gradient: 'bg-gradient-to-br from-red-400 to-red-600',
  },
  {
    title: 'PCOS',
    prompt: 'What is PCOS and what are its symptoms?',
    icon: Zap,
    gradient: 'bg-gradient-to-br from-purple-400 to-indigo-500',
  },
  {
    title: 'General Wellness',
    prompt: 'What are some key wellness tips for women?',
    icon: PersonStanding,
    gradient: 'bg-gradient-to-br from-teal-400 to-cyan-500',
  },
  {
    title: 'Heart Health',
    prompt: 'Tell me about Heart Health for women',
    icon: Heart,
    gradient: 'bg-gradient-to-br from-pink-500 to-red-500',
  },
  {
    title: 'Mental Health',
    prompt: 'What are some mental health tips for women?',
    icon: BrainCircuit,
    gradient: 'bg-gradient-to-br from-purple-500 to-indigo-500',
  },
  {
    title: 'Nutrition',
    prompt: 'What are some healthy eating tips for women?',
    icon: Apple,
    gradient: 'bg-gradient-to-br from-green-500 to-emerald-500',
  },
  {
    title: 'Generate My Plan',
    prompt: 'GENERATE_PERSONALIZED_PLAN',
    icon: FileText,
    gradient: 'bg-gradient-to-br from-blue-600 to-violet-600',
  },
];
