'use client';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import type { Message } from '@/lib/types';
import { Stethoscope, User, Shield, ShieldAlert, ShieldCheck, Play, Pause, Speaker } from 'lucide-react';
import Image from 'next/image';
import { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';

const riskLevelConfig = {
  green: {
    icon: ShieldCheck,
    color: 'text-green-500',
    label: 'Safe',
  },
  yellow: {
    icon: ShieldAlert,
    color: 'text-yellow-500',
    label: 'Monitor',
  },
  red: {
    icon: Shield,
    color: 'text-red-500',
    label: 'Seek Help',
  },
};

export function ChatMessage({ message, language = 'en' }: { message: Message, language?: 'en' | 'gu' | 'hi' }) {
  const isUser = message.role === 'user';
  const riskConfig = message.riskLevel ? riskLevelConfig[message.riskLevel] : null;

  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audioElement = audioRef.current;
    if (audioElement) {
      const handlePlay = () => setIsPlaying(true);
      const handlePause = () => setIsPlaying(false);
      const handleEnded = () => setIsPlaying(false);

      audioElement.addEventListener('play', handlePlay);
      audioElement.addEventListener('pause', handlePause);
      audioElement.addEventListener('ended', handleEnded);

      // Autoplay if audio data is available on mount for assistant messages
      if (message.audioDataUri && !isUser) {
        audioElement.play().catch(e => console.error("Autoplay failed:", e));
      }

      return () => {
        audioElement.removeEventListener('play', handlePlay);
        audioElement.removeEventListener('pause', handlePause);
        audioElement.removeEventListener('ended', handleEnded);
      };
    }
  }, [message.audioDataUri, isUser]);

  const handlePlayPause = () => {
    const audioElement = audioRef.current;
    if (!audioElement) return;

    if (isPlaying) {
      audioElement.pause();
    } else {
      audioElement.play();
    }
  };
  
  const getBotIcon = () => {
    if (message.audioDataUri) {
        return <Speaker className="w-5 h-5 text-primary" />
    }
    return <Stethoscope className="w-5 h-5 text-primary" />
  }

  return (
    <div
      className={cn('group/message flex items-start gap-3 my-6 animate-in fade-in-0 zoom-in-95', {
        'justify-end': isUser,
      })}
    >
      {!isUser && (
        <Avatar className="w-9 h-9 border bg-background">
          <AvatarFallback className="bg-primary/10">
            {getBotIcon()}
          </AvatarFallback>
        </Avatar>
      )}

      <div
        className={cn(
          'p-3 rounded-2xl max-w-[80%] shadow-md flex flex-col gap-2 relative transition-all duration-300',
          {
            'bg-gradient-to-br from-primary via-primary/80 to-primary text-primary-foreground animate-background-pan': isUser,
            'bg-card text-card-foreground border': !isUser,
          }
        )}
        style={{ backgroundSize: '200% 200%' }}
      >
        {riskConfig && !isUser && (
          <div className={cn("flex items-center gap-2 text-xs font-semibold mb-2", riskConfig.color)}>
            <riskConfig.icon className="w-4 h-4" />
            <span>{riskConfig.label}</span>
          </div>
        )}
        {message.imageUrl && (
            <Image 
                src={message.imageUrl} 
                alt="User upload" 
                width={300} 
                height={300} 
                className="rounded-lg"
            />
        )}
        {message.content && <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>}
        
        {!isUser && message.audioDataUri && (
             <Button
                variant="ghost"
                size="icon"
                className="absolute -right-11 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full opacity-0 group-hover/message:opacity-100 transition-opacity"
                onClick={handlePlayPause}
            >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span className="sr-only">{isPlaying ? 'Pause' : 'Play'} audio</span>
            </Button>
        )}
      </div>

      {isUser && (
        <Avatar className="w-9 h-9 border bg-background">
          <AvatarFallback className="bg-accent/20">
            <User className="w-5 h-5 text-accent-foreground" />
          </AvatarFallback>
        </Avatar>
      )}

      {message.audioDataUri && <audio ref={audioRef} src={message.audioDataUri} className="hidden" preload="auto" />}
    </div>
  );
}
