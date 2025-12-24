'use client';

import { Stethoscope } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <Stethoscope className="w-8 h-8 text-primary animate-heartbeat" />
      <h1 className="text-2xl font-bold tracking-tight text-foreground whitespace-nowrap">
        HealthBot AI
      </h1>
    </div>
  );
}
