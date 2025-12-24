'use client';

import React, { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Wind, Waves, Music, Moon, Headphones } from 'lucide-react';

const BreathingExercise = () => {
  const [breathingState, setBreathingState] = useState<'idle' | 'inhale' | 'hold' | 'exhale'>('idle');
  const [animationClass, setAnimationClass] = useState('');

  const startBreathing = () => {
    setBreathingState('inhale');
  };

  useEffect(() => {
    if (breathingState === 'idle') {
      setAnimationClass('');
      return;
    }

    let timer: NodeJS.Timeout;
    if (breathingState === 'inhale') {
      setAnimationClass('animate-inhale');
      timer = setTimeout(() => setBreathingState('hold'), 4000);
    } else if (breathingState === 'hold') {
      setAnimationClass('animate-hold');
      timer = setTimeout(() => setBreathingState('exhale'), 7000);
    } else if (breathingState === 'exhale') {
      setAnimationClass('animate-exhale');
      timer = setTimeout(() => setBreathingState('idle'), 8000);
    }

    return () => clearTimeout(timer);
  }, [breathingState]);

  const stateText = {
    idle: 'Start',
    inhale: 'Inhale through your nose (4s)',
    hold: 'Hold your breath (7s)',
    exhale: 'Exhale through your mouth (8s)',
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>4-7-8 Breathing Exercise</CardTitle>
        <CardDescription>A simple technique to calm your nerves and relax your body.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center gap-8 py-10">
        <div className="relative w-48 h-48 flex items-center justify-center">
          <div
            className={cn(
              'absolute w-full h-full rounded-full bg-primary/20 transition-transform duration-2000',
              animationClass
            )}
          />
          <div
            className={cn(
              'relative w-24 h-24 rounded-full bg-primary flex items-center justify-center text-center text-primary-foreground transition-transform duration-2000',
              animationClass
            )}
          >
            <Wind className="w-10 h-10" />
          </div>
        </div>
        <p className="text-lg font-medium text-center h-6">{stateText[breathingState]}</p>
      </CardContent>
      <CardFooter>
        <Button
          className="w-full"
          onClick={startBreathing}
          disabled={breathingState !== 'idle'}
        >
          {breathingState === 'idle' ? 'Begin Session' : 'Session in Progress...'}
        </Button>
      </CardFooter>
    </Card>
  );
};

const QuickMeditation = () => (
  <Card>
    <CardHeader>
      <CardTitle>5-Minute Mindful Meditation</CardTitle>
      <CardDescription>A quick guided meditation to reset your mind.</CardDescription>
    </CardHeader>
    <CardContent className="space-y-4 text-sm text-muted-foreground">
      <ol className="list-decimal list-inside space-y-3">
        <li>
          <strong>Find a Comfortable Position:</strong> Sit or lie down in a quiet place. Close your eyes gently and rest your hands in a comfortable position.
        </li>
        <li>
          <strong>Focus on Your Breath:</strong> Bring your attention to your breath. Notice the sensation of air entering your nostrils, filling your lungs, and then leaving your body. Don't try to change it, just observe.
        </li>
        <li>
          <strong>Body Scan:</strong> Gently guide your attention through your body. Start from your toes and move up to your head. Notice any sensations of warmth, coolness, or tingling without judgment.
        </li>
        <li>
          <strong>Acknowledge Thoughts:</strong> Your mind will wander. When it does, gently acknowledge the thought without getting carried away by it, and then guide your focus back to your breath.
        </li>
        <li>
          <strong>Conclude Gently:</strong> After a few minutes, slowly bring your awareness back to the room. Wiggle your fingers and toes, and when you're ready, slowly open your eyes.
        </li>
      </ol>
    </CardContent>
  </Card>
);

const MusicRecommendations = () => (
  <Card>
    <CardHeader>
      <CardTitle>Relaxing Music</CardTitle>
      <CardDescription>Music to help you unwind and de-stress.</CardDescription>
    </CardHeader>
    <CardContent className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Listening to calming music can lower cortisol levels and reduce stress. Here are some genres and a link to a curated playlist to get you started.
      </p>
      <div className="grid grid-cols-2 gap-4">
        <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
          <Waves className="w-6 h-6 text-primary" />
          <span className="font-medium">Ambient Music</span>
        </div>
        <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
          <Headphones className="w-6 h-6 text-primary" />
          <span className="font-medium">Lofi Hip Hop</span>
        </div>
        <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
          <Music className="w-6 h-6 text-primary" />
          <span className="font-medium">Classical</span>
        </div>
        <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
          <Wind className="w-6 h-6 text-primary" />
          <span className="font-medium">Nature Sounds</span>
        </div>
      </div>
    </CardContent>
    <CardFooter>
      <Button asChild className="w-full">
        <a href="https://www.youtube.com/results?search_query=relaxing+music" target="_blank" rel="noopener noreferrer">
          Find Relaxing Music on YouTube
        </a>
      </Button>
    </CardFooter>
  </Card>
);

const SleepSuggestions = () => (
  <Card>
    <CardHeader>
      <CardTitle>Improve Your Sleep Routine</CardTitle>
      <CardDescription>Tips for a more restful night's sleep.</CardDescription>
    </CardHeader>
    <CardContent className="space-y-4 text-sm text-muted-foreground">
      <ul className="list-disc list-inside space-y-3">
        <li><strong>Consistent Schedule:</strong> Go to bed and wake up at the same time every day, even on weekends.</li>
        <li><strong>Create a Relaxing Bedtime Ritual:</strong> Read a book, take a warm bath, or listen to calm music.</li>
        <li><strong>Optimize Your Bedroom:</strong> Keep it dark, quiet, and cool. Consider blackout curtains or a white noise machine.</li>
        <li><strong>Limit Screen Time:</strong> Avoid phones, tablets, and computers at least an hour before bed. The blue light can disrupt sleep.</li>
        <li><strong>Watch What You Eat and Drink:</strong> Avoid large meals, caffeine, and alcohol close to bedtime.</li>
        <li><strong>Get Some Exercise:</strong> Regular physical activity can promote better sleep, but try not to exercise too close to bedtime.</li>
      </ul>
    </CardContent>
  </Card>
);


export function StressReliefModule() {
  return (
    <div className="w-full max-w-4xl mx-auto py-8 px-4">
      <h2 className="text-2xl font-bold text-center mb-6">Stress & Anxiety Relief</h2>
      <Tabs defaultValue="breathing" className="w-full">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4">
          <TabsTrigger value="breathing"><Wind className="mr-2 h-4 w-4" />Breathing</TabsTrigger>
          <TabsTrigger value="meditation"><Waves className="mr-2 h-4 w-4" />Meditation</TabsTrigger>
          <TabsTrigger value="music"><Music className="mr-2 h-4 w-4" />Music</TabsTrigger>
          <TabsTrigger value="sleep"><Moon className="mr-2 h-4 w-4" />Sleep</TabsTrigger>
        </TabsList>
        <TabsContent value="breathing">
          <BreathingExercise />
        </TabsContent>
        <TabsContent value="meditation">
          <QuickMeditation />
        </TabsContent>
        <TabsContent value="music">
          <MusicRecommendations />
        </TabsContent>
        <TabsContent value="sleep">
          <SleepSuggestions />
        </TabsContent>
      </Tabs>
    </div>
  );
}
