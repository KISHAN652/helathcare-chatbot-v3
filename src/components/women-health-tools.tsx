'use client';

import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Calendar as CalendarIcon, Heart, Droplets, Baby } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { format, addDays } from 'date-fns';

export function WomenHealthTools() {
  const [lastPeriodDate, setLastPeriodDate] = useState<Date | undefined>();
  const [cycleLength, setCycleLength] = useState('28');
  const [calculationResult, setCalculationResult] = useState<{
    nextPeriod: string;
    fertileWindowStart: string;
    fertileWindowEnd: string;
    ovulationDay: string;
  } | null>(null);
  
  const [lastPeriodForDueDate, setLastPeriodForDueDate] = useState<Date | undefined>();
  const [dueDate, setDueDate] = useState<string | null>(null);

  const [isPeriodPickerOpen, setIsPeriodPickerOpen] = useState(false);
  const [isDueDatePickerOpen, setIsDueDatePickerOpen] = useState(false);


  const calculateCycle = (e: React.FormEvent) => {
    e.preventDefault();
    if (lastPeriodDate && cycleLength) {
      const cycle = parseInt(cycleLength, 10);
      const nextPeriodDate = addDays(lastPeriodDate, cycle);
      const ovulationDay = addDays(nextPeriodDate, -14);
      const fertileStart = addDays(ovulationDay, -5);
      const fertileEnd = addDays(ovulationDay, 1);

      setCalculationResult({
        nextPeriod: format(nextPeriodDate, 'PPP'),
        fertileWindowStart: format(fertileStart, 'PPP'),
        fertileWindowEnd: format(fertileEnd, 'PPP'),
        ovulationDay: format(ovulationDay, 'PPP'),
      });
    }
  };

  const calculateDueDate = (e: React.FormEvent) => {
    e.preventDefault();
    if (lastPeriodForDueDate) {
      // Naegele's rule: Add 280 days (40 weeks) to the first day of the last menstrual period
      const estimatedDueDate = addDays(lastPeriodForDueDate, 280);
      setDueDate(format(estimatedDueDate, 'PPP'));
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto py-8 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/20 rounded-full animate-glow-pulse" style={{ filter: 'blur(100px)'}}></div>
      <div className="relative">
        <h2 className="text-2xl font-bold text-center mb-6">Women's Health Tools</h2>
        <Tabs defaultValue="period-tracker" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="period-tracker"><Droplets className="mr-2 h-4 w-4"/>Period Tracker</TabsTrigger>
            <TabsTrigger value="due-date"><Baby className="mr-2 h-4 w-4"/>Due Date Calculator</TabsTrigger>
          </TabsList>
          <TabsContent value="period-tracker">
            <Card>
              <CardHeader>
                <CardTitle>Period &amp; Ovulation Calculator</CardTitle>
                <CardDescription>Estimate your next period, fertile window, and ovulation day.</CardDescription>
              </CardHeader>
              <form onSubmit={calculateCycle}>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="last-period">First Day of Last Period</Label>
                      <Popover open={isPeriodPickerOpen} onOpenChange={setIsPeriodPickerOpen}>
                        <PopoverTrigger asChild>
                          <Button
                            variant={"outline"}
                            className="w-full justify-start text-left font-normal"
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {lastPeriodDate ? format(lastPeriodDate, "PPP") : <span>Pick a date</span>}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar
                            mode="single"
                            selected={lastPeriodDate}
                            onSelect={(date) => {
                                setLastPeriodDate(date);
                                setIsPeriodPickerOpen(false);
                            }}
                            initialFocus
                            disabled={(date) => date > new Date() || date < new Date("1900-01-01")}
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                    <div>
                      <Label htmlFor="cycle-length">Average Cycle Length (days)</Label>
                      <Input 
                        id="cycle-length" 
                        type="number" 
                        value={cycleLength}
                        onChange={(e) => setCycleLength(e.target.value)} 
                        placeholder="e.g., 28" 
                        required 
                      />
                    </div>
                  </div>
                  {calculationResult && (
                    <div className="space-y-4 pt-4">
                        <Card className="bg-muted/50">
                            <CardHeader className="p-4">
                                <CardTitle className="text-base flex items-center gap-2">
                                    <CalendarIcon className="w-5 h-5 text-primary" />
                                    Estimated Next Period
                                </CardTitle>
                                <CardDescription className="text-lg font-semibold text-foreground">
                                    {calculationResult.nextPeriod}
                                </CardDescription>
                            </CardHeader>
                        </Card>
                         <Card className="bg-muted/50">
                            <CardHeader className="p-4">
                                <CardTitle className="text-base flex items-center gap-2">
                                    <Heart className="w-5 h-5 text-pink-500"/>
                                    Estimated Fertile Window
                                </CardTitle>

                                <CardDescription className="text-lg font-semibold text-foreground">
                                    {calculationResult.fertileWindowStart} - {calculationResult.fertileWindowEnd}
                                </CardDescription>
                                 <p className="text-xs text-muted-foreground pt-1">
                                    (Ovulation is likely around {calculationResult.ovulationDay})
                                 </p>
                            </CardHeader>
                        </Card>
                    </div>
                  )}
                </CardContent>
                <CardFooter>
                  <Button type="submit" className="w-full">Calculate</Button>
                </CardFooter>
              </form>
            </Card>
          </TabsContent>
          <TabsContent value="due-date">
             <Card>
              <CardHeader>
                <CardTitle>Pregnancy Due Date Calculator</CardTitle>
                <CardDescription>Estimate your baby's due date based on your last period.</CardDescription>
              </CardHeader>
              <form onSubmit={calculateDueDate}>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="last-period-due-date">First Day of Last Period</Label>
                    <Popover open={isDueDatePickerOpen} onOpenChange={setIsDueDatePickerOpen}>
                      <PopoverTrigger asChild>
                        <Button
                          variant={"outline"}
                          className="w-full justify-start text-left font-normal"
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {lastPeriodForDueDate ? format(lastPeriodForDueDate, "PPP") : <span>Pick a date</span>}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={lastPeriodForDueDate}
                          onSelect={(date) => {
                            setLastPeriodForDueDate(date);
                            setIsDueDatePickerOpen(false);
                          }}
                          initialFocus
                          disabled={(date) => date > new Date() || date < new Date("1900-01-01")}
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                  {dueDate && (
                    <div className="space-y-4 pt-4">
                        <Card className="bg-muted/50 text-center">
                            <CardHeader className="p-4">
                                <CardTitle className="text-base flex items-center justify-center gap-2">
                                    <Baby className="w-5 h-5 text-primary" />
                                    Your Estimated Due Date
                                </CardTitle>
                                <CardDescription className="text-2xl font-bold text-foreground pt-2">
                                    {dueDate}
                                </CardDescription>
                            </CardHeader>
                        </Card>
                    </div>
                  )}
                </CardContent>
                <CardFooter>
                  <Button type="submit" className="w-full" disabled={!lastPeriodForDueDate}>Calculate Due Date</Button>
                </CardFooter>
              </form>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
