'use client';

import { Stethoscope } from 'lucide-react';
import { Avatar, AvatarFallback } from './ui/avatar';

export function StethoscopeLoader() {
  return (
    <div className="flex items-start gap-3 my-6 animate-in fade-in-0 zoom-in-95">
      <Avatar className="w-9 h-9 border bg-background">
        <AvatarFallback className="bg-primary/10">
          <Stethoscope className="w-5 h-5 text-primary animate-heartbeat" />
        </AvatarFallback>
      </Avatar>
      <div className="p-3 rounded-lg max-w-[80%] shadow-sm bg-card text-card-foreground">
        <div className="flex items-center justify-center gap-2 p-2">
          <div className="relative flex items-center justify-center w-8 h-8">
            <div className="absolute w-full h-full rounded-full bg-primary/20 animate-pulse-wave" style={{ animationDelay: '0s' }}></div>
            <div className="absolute w-full h-full rounded-full bg-primary/20 animate-pulse-wave" style={{ animationDelay: '0.5s' }}></div>
            <Stethoscope className="w-5 h-5 text-primary animate-heartbeat" />
          </div>
          <p className="ml-2 text-sm text-muted-foreground">Analyzing...</p>
        </div>
      </div>
    </div>
  );
}
