'use client';

import React, { useState, useTransition, useRef, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { SendHorizontal, ShieldCheck, Plus, Paperclip, Languages, Check, Hospital, Map, Stethoscope, Pill, PersonStanding, BookOpen, Clock, TestTube2, FileText, Menu, Bed, BrainCircuit, Heart, Dumbbell, Apple, ChevronDown, Feather, X, Bell } from 'lucide-react';

import type { Message } from '@/lib/types';
import { getAiResponse } from '@/app/actions';
import { quickQuestions, womensQuickQuestions, type QuickQuestion } from '@/lib/quick-questions';
import { healthQuiz, type HealthQuizItem } from '@/lib/health-quiz';


import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { ChatMessage } from '@/components/chat-message';
import { Logo } from '@/components/logo';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { HealthTipsBanner } from '@/components/health-tips-banner';
import { HealthCalculators } from '@/components/health-calculators';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu"
import { StethoscopeLoader } from '@/components/stethoscope-loader';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { StressReliefModule } from '@/components/stress-relief-module';
import { WomenHealthTools } from '@/components/women-health-tools';


const chatFormSchema = z.object({
  message: z.string(),
});

const typingSentences = [
  "Hi, I'm your Health Assistant",
  "How can I help you today?"
];

// Helper function to shuffle an array
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

const getNumberOfQuestions = () => {
    if (typeof window === 'undefined') return 4; // Default for SSR
    return window.innerWidth >= 768 ? 4 : 4;
};

export default function Home() {
  const { toast } = useToast();
  const [messages, setMessages] = useState<Message[]>([]);
  const [isPending, startTransition] = useTransition();
  const [showChat, setShowChat] = useState(false);
  const [animatedText, setAnimatedText] = useState('');
  const [sentenceIndex, setSentenceIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [displayedQuestions, setDisplayedQuestions] = useState<QuickQuestion[]>([]);
  const [language, setLanguage] = useState<'en' | 'gu' | 'hi'>('en');
  const [isWomenHealthMode, setIsWomenHealthMode] = useState(false);
  const [answerLength, setAnswerLength] = useState<'quick' | 'detailed' | 'expert'>('detailed');
  const [isQuizActive, setIsQuizActive] = useState(false);
  const [currentQuizQuestionIndex, setCurrentQuizQuestionIndex] = useState(0);
  const [shuffledQuiz, setShuffledQuiz] = useState<HealthQuizItem[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showQuizAnswer, setShowQuizAnswer] = useState(false);

  
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isInputFocused, setIsInputFocused] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isPending]);

  useEffect(() => {
    toast({
      title: 'Welcome back, Shreya',
    });
    setShuffledQuiz(shuffleArray(healthQuiz));
  }, []);

  useEffect(() => {
    const typingSpeed = 100;
    const deletingSpeed = 50;
    const delay = 2000;

    const handleTyping = () => {
      const currentSentence = typingSentences[sentenceIndex];
      if (isDeleting) {
        if (charIndex > 0) {
          setAnimatedText(currentSentence.substring(0, charIndex - 1));
          setCharIndex(charIndex - 1);
        } else {
          setIsDeleting(false);
          setSentenceIndex((prev) => (prev + 1) % typingSentences.length);
        }
      } else {
        if (charIndex < currentSentence.length) {
          setAnimatedText(currentSentence.substring(0, charIndex + 1));
          setCharIndex(charIndex + 1);
        } else {
          setTimeout(() => setIsDeleting(true), delay);
        }
      }
    };

    const timeout = setTimeout(handleTyping, isDeleting ? deletingSpeed : typingSpeed);
    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, sentenceIndex]);
  
  useEffect(() => {
    const sourceQuestions = isWomenHealthMode ? womensQuickQuestions : quickQuestions;
    const filteredQuestions = sourceQuestions.filter(q => q.prompt !== 'GENERATE_PERSONALIZED_PLAN');
    const planQuestion = sourceQuestions.find(q => q.prompt === 'GENERATE_PERSONALIZED_PLAN');
    
    const updateDisplayedQuestions = () => {
      const numQuestions = getNumberOfQuestions();
      const nonPlanQuestionsToShow = numQuestions > 0 ? numQuestions - 1 : 0;
      let questionsToShow = shuffleArray(filteredQuestions).slice(0, nonPlanQuestionsToShow);
      if (planQuestion && numQuestions > 0) {
        questionsToShow.push(planQuestion);
      }
      setDisplayedQuestions(shuffleArray(questionsToShow));
    };

    // Set initial questions
    updateDisplayedQuestions();

    // Add resize listener
    window.addEventListener('resize', updateDisplayedQuestions);

    // Change questions every 5 seconds
    const interval = setInterval(updateDisplayedQuestions, 5000);

    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', updateDisplayedQuestions);
    };
  }, [isWomenHealthMode]);

  const form = useForm<z.infer<typeof chatFormSchema>>({
    resolver: zodResolver(chatFormSchema),
    defaultValues: {
      message: '',
    },
  });
  
  const handleImageUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
        const imageDataUri = e.target?.result as string;
        
        const userMessage: Message = {
            id: crypto.randomUUID(),
            role: 'user',
            content: form.getValues('message') || "What do you see in this image?",
            imageUrl: imageDataUri,
        };
        
        const newMessages = [...messages, userMessage];
        setMessages(newMessages);
        form.reset();
        setShowChat(true);

        startTransition(async () => {
            const { answer, error, audioDataUri } = await getAiResponse(newMessages, language, isWomenHealthMode, answerLength, imageDataUri);

            if (error) {
                toast({ variant: 'destructive', title: 'Error', description: error });
                const errorMessage: Message = {
                    id: crypto.randomUUID(),
                    role: 'assistant',
                    content: `Sorry, something went wrong. Please try again.`,
                    riskLevel: 'yellow',
                };
                setMessages(prev => [...prev, errorMessage]);
                return;
            }

            const assistantMessage: Message = {
                id: crypto.randomUUID(),
                role: 'assistant',
                content: answer!,
                riskLevel: 'yellow', // Default for images
                audioDataUri,
            };
            setMessages(prev => [...prev, assistantMessage]);
        });
    };
    reader.readAsDataURL(file);
  };

  const processRequest = (requestMessages: Message[]) => {
    setMessages(requestMessages);
    setShowChat(true);

    startTransition(async () => {
      const { answer, riskLevel, error, audioDataUri } = await getAiResponse(requestMessages, language, isWomenHealthMode, answerLength);
      
      if (error) {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: error,
        });
        const errorMessage: Message = {
            id: crypto.randomUUID(),
            role: 'assistant',
            content: `Sorry, something went wrong. Please try again.`,
            riskLevel: 'yellow',
        }
        setMessages(prev => [...prev, errorMessage]);
        return;
      }
      
      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: answer!,
        riskLevel: riskLevel ?? 'green',
        audioDataUri: audioDataUri ?? undefined,
      };
      
      setMessages(prev => [...prev, assistantMessage]);
    });
  }

  const handleTopicSelect = (topic: string) => {
    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: topic,
    };
    form.reset();
    processRequest([...messages, userMessage]);
  };

  const onSubmit = (values: z.infer<typeof chatFormSchema>) => {
    if(!values.message) return;

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: values.message,
    };
    
    form.reset();
    processRequest([...messages, userMessage]);
  };
  
  const handleEmergencySearch = (placeType: 'hospital' | 'clinic' | 'pharmacy') => {
    if (!navigator.geolocation) {
      toast({
        variant: 'destructive',
        title: 'Geolocation not supported',
        description: "Your browser doesn't support geolocation.",
      });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const url = `https://www.google.com/maps/search/?api=1&query=${placeType}+near+${latitude},${longitude}`;
        window.open(url, '_blank');
      },
      () => {
        toast({
          variant: 'destructive',
          title: 'Unable to retrieve your location',
          description: 'Please enable location services in your browser settings.',
        });
      }
    );
  };
  
  const handleNewChat = () => {
    setMessages([]);
    setShowChat(false);
    toast({
        title: "New chat started",
        description: "Your previous conversation has been cleared.",
    });
  };

  const handleNextQuizQuestion = () => {
    setShowQuizAnswer(false);
    setSelectedAnswer(null);
    setCurrentQuizQuestionIndex((prev) => (prev + 1) % shuffledQuiz.length);
  };
  
  const handleAnswerSelect = (index: number) => {
    setSelectedAnswer(index);
    setShowQuizAnswer(true);
  };

  const renderAnimatedText = () => {
    if (animatedText.startsWith('Hi,')) {
      return (
        <>
          <span className="text-primary">Hi,</span>
          <span>{animatedText.substring(3)}</span>
        </>
      );
    }
    return <span>{animatedText}</span>;
  };

  const renderSpinnerOrQuiz = () => {
    const commonContainerClasses = "relative w-full h-full flex items-center justify-center transition-all duration-500";
    const spinnerSize = isQuizActive ? 'w-full h-full' : 'w-64 h-64 sm:w-80 sm:h-80';

    if (isQuizActive) {
        if (shuffledQuiz.length === 0) return null;
        const currentQuestion = shuffledQuiz[currentQuizQuestionIndex];

        return (
            <div className={cn(commonContainerClasses, spinnerSize, "p-4 sm:p-6 bg-card/80 backdrop-blur-md rounded-full cursor-default overflow-hidden")}>
                <div className="absolute inset-0 bg-primary/20 rounded-full animate-glow-pulse" style={{ filter: 'blur(40px)'}}></div>
                <div className="relative z-10 w-full text-center">
                    <Button variant="ghost" size="icon" className="absolute -top-2 sm:-top-4 -right-2 sm:-right-4 z-20 h-8 w-8 sm:h-10 sm:w-10" onClick={() => setIsQuizActive(false)}>
                        <X className="w-4 h-4 sm:w-5 sm:w-5" />
                    </Button>
                    <div className="animate-in fade-in-50 duration-500 w-full">
                        <h3 className="text-sm sm:text-base md:text-lg font-semibold mb-3 sm:mb-4">{currentQuestion.question}</h3>
                        <div className="grid grid-cols-2 gap-2 sm:gap-3">
                            {currentQuestion.options.map((option, index) => {
                                const isCorrect = index === currentQuestion.correctAnswerIndex;
                                const isSelected = selectedAnswer === index;

                                let buttonVariant: "secondary" | "destructive" | "default" = "secondary";
                                if(showQuizAnswer) {
                                    if (isCorrect) buttonVariant = "default";
                                    else if (isSelected && !isCorrect) buttonVariant = "destructive";
                                }

                                return (
                                    <Button
                                        key={index}
                                        variant={buttonVariant}
                                        size="sm"
                                        className="h-auto py-1.5 px-2.5 text-xs sm:text-sm whitespace-normal"
                                        onClick={() => handleAnswerSelect(index)}
                                        disabled={showQuizAnswer}
                                    >
                                        {option}
                                    </Button>
                                );
                            })}
                        </div>
                        {showQuizAnswer && (
                            <Button onClick={handleNextQuizQuestion} size="sm" className="mt-4 sm:mt-5">
                                Next Question
                            </Button>
                        )}
                    </div>
                </div>
            </div>
        )
    }

    return (
      <div 
        className={cn(commonContainerClasses, spinnerSize, "cursor-pointer")} 
        onClick={() => setIsQuizActive(true)}
      >
        <div className={cn("absolute inset-0 bg-primary rounded-full animate-spin-slow")} style={{ filter: 'blur(48px)', opacity: 0.9 }}></div>
        <div className={cn("relative w-24 h-24 bg-primary/30 backdrop-blur-sm rounded-full flex items-center justify-center animate-spin-slow")}>
            <Plus className={cn("w-12 h-12 text-primary-foreground animate-heartbeat")} />
        </div>
      </div>
    )
  }
  
  const languageOptions: { value: 'en' | 'gu' | 'hi'; label: string }[] = [
    { value: 'en', label: 'English' },
    { value: 'gu', label: 'ગુજરાતી' },
    { value: 'hi', label: 'हिन्दी' },
  ];
  
  const answerLengthOptions: { value: 'quick' | 'detailed' | 'expert'; label: string; icon: React.FC<React.ComponentProps<"svg">> }[] = [
    { value: 'quick', label: 'Quick', icon: Clock },
    { value: 'detailed', label: 'Detailed', icon: BookOpen },
    { value: 'expert', label: 'Expert', icon: TestTube2 },
  ];
  
  const CurrentAnswerIcon = answerLengthOptions.find(opt => opt.value === answerLength)?.icon || Feather;

  return (
    <div className={cn(
        "flex flex-col h-screen bg-background text-foreground dark",
        isWomenHealthMode && "women-health-theme"
    )}>
      
      <HealthTipsBanner />
      <header className="flex items-center justify-between p-2 md:p-4 shrink-0 bg-background/80 backdrop-blur-sm sticky top-0 z-10 shadow-lg">
        <div className="flex items-center gap-1 md:gap-2">
            <Button variant="ghost" size="sm" onClick={handleNewChat} className="md:px-4">
                <Plus className="h-4 w-4 md:mr-2" />
                <span className="hidden md:inline">New Chat</span>
            </Button>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="text-red-500 hover:bg-red-500/10 hover:text-red-500 md:px-4">
                        <Map className="h-4 w-4 md:mr-2" />
                        <span className="hidden md:inline">Emergency</span>
                        <ChevronDown className="h-4 w-4 ml-1 hidden md:inline"/>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                    <DropdownMenuItem onClick={() => handleEmergencySearch('hospital')}>
                        <Hospital className="mr-2 h-4 w-4" />
                        <span>Find Hospitals</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleEmergencySearch('clinic')}>
                        <Stethoscope className="mr-2 h-4 w-4" />
                        <span>Find Clinics</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleEmergencySearch('pharmacy')}>
                        <Pill className="mr-2 h-4 w-4" />
                        <span>Find Pharmacies</span>
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
        <div className="absolute left-1/2 -translate-x-1/2">
            <Logo />
        </div>
        <div className="flex items-center gap-2 md:gap-4">
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Settings</span>
                </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-64">
                    <DropdownMenuLabel>Settings</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                        <div className="flex items-center justify-between w-full">
                            <Label htmlFor="women-health-mode" className="flex items-center gap-2 cursor-pointer">
                                <PersonStanding className="h-5 w-5 text-pink-500" />
                                <span>For Women</span>
                            </Label>
                            <Switch 
                                id="women-health-mode"
                                checked={isWomenHealthMode}
                                onCheckedChange={setIsWomenHealthMode}
                            />
                        </div>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuLabel>Language</DropdownMenuLabel>
                    <DropdownMenuRadioGroup value={language} onValueChange={(value) => setLanguage(value as 'en' | 'gu' | 'hi')}>
                        {languageOptions.map((lang) => (
                            <DropdownMenuRadioItem key={lang.value} value={lang.value} className="cursor-pointer">
                                <Languages className="mr-2 h-4 w-4" />
                                {lang.label}
                            </DropdownMenuRadioItem>
                        ))}
                    </DropdownMenuRadioGroup>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
      </header>

      <main className={cn("flex-1 overflow-y-auto", {"hidden": showChat})}>
        <div className="text-center">
            <div className="max-w-4xl px-4 py-10 mx-auto text-center sm:py-20">
            <div className={cn("flex justify-center mb-8 h-64 md:h-80 items-center")}>
              <div className={cn("relative transition-all duration-500", isQuizActive ? "w-full max-w-xl h-full" : "w-64 h-64 sm:w-80 sm:h-80")}>
                  {renderSpinnerOrQuiz()}
              </div>
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl h-20">
                {renderAnimatedText()}
                <span className="animate-blink">|</span>
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
                Ask me anything about health, wellness, nutrition, or symptoms. I'm here to help 24/7.
            </p>
            <div className="grid grid-cols-2 gap-2 mt-12 md:grid-cols-4 sm:gap-4 max-w-4xl mx-auto">
                {displayedQuestions.map((q) => (
                <Button 
                    key={q.title}
                    variant="secondary" 
                    className="h-24 flex-col gap-2 bg-card hover:bg-card/80 transition-transform transform hover:scale-105" 
                    onClick={() => handleTopicSelect(q.prompt)}
                >
                    <div className={cn("w-12 h-12 rounded-lg flex items-center justify-center", q.gradient)}>
                    <q.icon className="w-6 h-6 text-white" />
                    </div>
                    <span>{q.title}</span>
                </Button>
                ))}
            </div>
            </div>
            {isWomenHealthMode ? (
                <WomenHealthTools />
            ) : (
                <>
                    <HealthCalculators />
                    <StressReliefModule />
                </>
            )}
        </div>
      </main>

      <div className={cn("flex flex-col flex-1 w-full max-w-4xl mx-auto", {"hidden": !showChat})}>
        <div className="flex-1 overflow-y-auto px-4 py-6">
            {messages.map((msg) => (
              <ChatMessage key={msg.id} message={msg} language={language} />
            ))}
            {isPending && <StethoscopeLoader />}
            <div ref={messagesEndRef} />
        </div>
      </div>
      
      <footer className="p-4 border-t bg-background shrink-0">
        <div className="max-w-4xl mx-auto">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="relative">
              <div
                className="relative flex items-center w-full"
              >
                <Button 
                  type="button" 
                  size="icon" 
                  variant="ghost" 
                  className="absolute left-1 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full" 
                  disabled={isPending}
                  onClick={(e) => {
                      e.stopPropagation();
                      fileInputRef.current?.click();
                  }}>
                  <Paperclip className="w-5 h-5 text-muted-foreground" />
                  <span className="sr-only">Attach image</span>
                </Button>

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem className="w-full">
                      <FormControl>
                        <Input
                          ref={(el) => {
                              field.ref(el);
                              inputRef.current = el;
                          }}
                          placeholder="Ask me about your health, or upload an image..."
                          className="w-full h-12 pl-12 pr-28 rounded-full bg-input text-base focus-visible:ring-1 focus-visible:ring-primary"
                          disabled={isPending}
                          {...field}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <div className="absolute right-1 top-1/2 -translate-y-1/2 z-10 flex items-center gap-1">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="sm" className="rounded-full h-10 px-3 flex items-center gap-1.5">
                        <CurrentAnswerIcon className="w-5 h-5 text-muted-foreground" />
                        <ChevronDown className="w-4 h-4 text-muted-foreground" />
                        <span className="sr-only">Answer Length</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Answer Length</DropdownMenuLabel>
                        <DropdownMenuRadioGroup value={answerLength} onValueChange={(value) => setAnswerLength(value as 'quick' | 'detailed' | 'expert')}>
                            {answerLengthOptions.map((opt) => (
                                <DropdownMenuRadioItem key={opt.value} value={opt.value} className="cursor-pointer">
                                    <opt.icon className="mr-2 h-4 w-4" />
                                    {opt.label}
                                </DropdownMenuRadioItem>
                            ))}
                        </DropdownMenuRadioGroup>
                    </DropdownMenuContent>
                  </DropdownMenu>
                  <Button type="submit" size="icon" className="rounded-full h-10 w-10" disabled={isPending || !form.formState.isValid && messages.length === 0}>
                      <SendHorizontal className="w-5 h-5" />
                      <span className="sr-only">Send</span>
                  </Button>
                </div>
              </div>
            </form>
          </Form>
          
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            accept="image/*"
            onChange={(e) => {
              if (e.target.files?.[0]) {
                handleImageUpload(e.target.files[0])
              }
            }}
          />
           <div className="flex items-center justify-center gap-2 mt-3 text-xs text-muted-foreground">
              <ShieldCheck className="w-4 h-4 text-green-500" />
              <span>AI provides general info only. Always consult a healthcare professional.</span>
           </div>
        </div>
      </footer>
    </div>
  );
}

    

    