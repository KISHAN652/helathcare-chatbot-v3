'use client';

import { useState, useEffect } from 'react';
import { Lightbulb } from 'lucide-react';

const tips = [
  'Drink 2–3L water daily to stay hydrated.',
  'Aim for 7–8 hours of quality sleep each night.',
  'Limit processed foods and opt for whole, nutritious options.',
  'Consider taking vitamins to supplement your diet.',
];

export function HealthTipsBanner() {
  const [currentTipIndex, setCurrentTipIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTipIndex((prevIndex) => (prevIndex + 1) % tips.length);
    }, 5000); // Changed to 5 seconds for demonstration, was 30000

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-primary/10 text-primary-foreground p-3 text-center text-sm flex items-center justify-center gap-2 overflow-hidden">
      <Lightbulb className="w-4 h-4 text-primary shrink-0" />
      <div className="relative h-5 flex items-center justify-center w-full">
        <p key={currentTipIndex} className="text-foreground animate-in fade-in slide-in-from-bottom-2 duration-500 absolute">
          {tips[currentTipIndex]}
        </p>
      </div>
    </div>
  );
}
