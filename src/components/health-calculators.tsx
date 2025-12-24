'use client';

import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Scale, HeartPulse, Bed, GlassWater } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export function HealthCalculators() {
  const [bmi, setBmi] = useState<{ value: number; category: string } | null>(null);
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [heightUnit, setHeightUnit] = useState<'cm' | 'in'>('cm');
  const [weightUnit, setWeightUnit] = useState<'kg' | 'lb'>('kg');

  const [sleepWakeUpTimes, setSleepWakeUpTimes] = useState<string[]>([]);

  const [waterIntake, setWaterIntake] = useState<number | null>(null);
  const [userWeightForWater, setUserWeightForWater] = useState('');
  const [waterWeightUnit, setWaterWeightUnit] = useState<'kg' | 'lb'>('kg');

  const calculateBmi = (e: React.FormEvent) => {
    e.preventDefault();
    const w = parseFloat(weight);
    const h = parseFloat(height);

    if (w > 0 && h > 0) {
      const weightInKg = weightUnit === 'lb' ? w * 0.453592 : w;
      const heightInM = heightUnit === 'in' ? h * 0.0254 : h / 100;
      const bmiValue = weightInKg / (heightInM * heightInM);
      
      let category = '';
      if (bmiValue < 18.5) category = 'Underweight';
      else if (bmiValue < 25) category = 'Normal weight';
      else if (bmiValue < 30) category = 'Overweight';
      else category = 'Obesity';

      setBmi({ value: parseFloat(bmiValue.toFixed(2)), category });
    }
  };

  const calculateSleep = () => {
    const now = new Date();
    const wakeUpTimes = [];
    // A sleep cycle is approx 90 minutes. It takes about 15 mins to fall asleep.
    const timeToFallAsleep = 15; 
    
    for (let i = 6; i > 2; i--) {
      const wakeUpTime = new Date(now.getTime() + (i * 90 + timeToFallAsleep) * 60000);
      wakeUpTimes.push(wakeUpTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }));
    }
    setSleepWakeUpTimes(wakeUpTimes);
  };
  
  React.useEffect(() => {
    calculateSleep();
    const interval = setInterval(calculateSleep, 60000); // update every minute
    return () => clearInterval(interval);
  }, []);

  const calculateWaterIntake = (e: React.FormEvent) => {
    e.preventDefault();
    const w = parseFloat(userWeightForWater);
    if (w > 0) {
      const weightInKg = waterWeightUnit === 'lb' ? w * 0.453592 : w;
      // General recommendation is 30-35 ml of water per kg of body weight
      const intake = weightInKg * 35; 
      setWaterIntake(parseFloat((intake / 1000).toFixed(2))); // Convert ml to L
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto py-8 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/20 rounded-full animate-glow-pulse" style={{ filter: 'blur(100px)'}}></div>
        <div className="relative">
            <h2 className="text-2xl font-bold text-center mb-6">Health Calculators</h2>
            <Tabs defaultValue="bmi" className="w-full">
                <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4">
                    <TabsTrigger value="bmi"><Scale className="mr-2 h-4 w-4"/>BMI</TabsTrigger>
                    <TabsTrigger value="heart-rate"><HeartPulse className="mr-2 h-4 w-4"/>Heart Rate</TabsTrigger>
                    <TabsTrigger value="sleep"><Bed className="mr-2 h-4 w-4"/>Sleep</TabsTrigger>
                    <TabsTrigger value="water"><GlassWater className="mr-2 h-4 w-4"/>Water</TabsTrigger>
                </TabsList>

                <TabsContent value="bmi">
                    <Card>
                        <CardHeader>
                            <CardTitle>BMI Calculator</CardTitle>
                            <CardDescription>Calculate your Body Mass Index.</CardDescription>
                        </CardHeader>
                        <form onSubmit={calculateBmi}>
                            <CardContent className="space-y-4">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <Label htmlFor="height">Height</Label>
                                        <div className="flex gap-2">
                                            <Input id="height" type="number" value={height} onChange={(e) => setHeight(e.target.value)} placeholder="e.g. 175" required />
                                            <Select value={heightUnit} onValueChange={(v: 'cm' | 'in') => setHeightUnit(v)}>
                                                <SelectTrigger className="w-[80px]">
                                                    <SelectValue />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="cm">cm</SelectItem>
                                                    <SelectItem value="in">in</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>
                                    <div>
                                        <Label htmlFor="weight">Weight</Label>
                                        <div className="flex gap-2">
                                            <Input id="weight" type="number" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="e.g. 70" required />
                                            <Select value={weightUnit} onValueChange={(v: 'kg' | 'lb') => setWeightUnit(v)}>
                                                <SelectTrigger className="w-[80px]">
                                                    <SelectValue />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="kg">kg</SelectItem>
                                                    <SelectItem value="lb">lb</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>
                                </div>
                                {bmi && (
                                    <div className="text-center p-4 bg-muted rounded-lg">
                                        <p className="text-lg">Your BMI is <span className="font-bold text-primary">{bmi.value}</span></p>
                                        <p className="text-md text-muted-foreground">This is considered <span className="font-semibold">{bmi.category}</span>.</p>
                                    </div>
                                )}
                            </CardContent>
                            <CardFooter>
                                <Button type="submit" className="w-full">Calculate</Button>
                            </CardFooter>
                        </form>
                    </Card>
                </TabsContent>

                <TabsContent value="heart-rate">
                    <Card>
                        <CardHeader>
                            <CardTitle>Heart Rate Check</CardTitle>
                            <CardDescription>How to check your pulse.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-2 text-sm text-muted-foreground">
                            <p>You can check your heart rate by taking your pulse at your wrist or neck.</p>
                            <ol className="list-decimal list-inside space-y-2 pl-2">
                                <li>Place your index and middle fingers on your wrist, at the base of your thumb, or on your neck to the side of your windpipe.</li>
                                <li>When you feel your pulse, count the number of beats in 15 seconds.</li>
                                <li>Multiply this number by 4 to get your heart rate in beats per minute (bpm).</li>
                            </ol>
                            <p className="pt-2 font-semibold">A normal resting heart rate for adults is between 60 and 100 bpm.</p>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="sleep">
                    <Card>
                        <CardHeader>
                            <CardTitle>Sleep Cycle Timer</CardTitle>
                            <CardDescription>If you go to bed now, wake up at one of these times for the best rest.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                                {sleepWakeUpTimes.map((time, index) => (
                                    <div key={index} className="p-4 bg-primary/10 rounded-lg">
                                        <p className="text-lg font-bold text-primary">{time}</p>
                                        <p className="text-xs text-muted-foreground">{6 - index} sleep cycles</p>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                        <CardFooter>
                            <p className="text-xs text-muted-foreground text-center w-full">Calculations are based on 90-minute sleep cycles and assume it takes 15 minutes to fall asleep.</p>
                        </CardFooter>
                    </Card>
                </TabsContent>

                <TabsContent value="water">
                    <Card>
                        <CardHeader>
                            <CardTitle>Water Requirement Calculator</CardTitle>
                            <CardDescription>Estimate your daily water intake needs.</CardDescription>
                        </CardHeader>
                        <form onSubmit={calculateWaterIntake}>
                            <CardContent className="space-y-4">
                                <div>
                                    <Label htmlFor="water-weight">Your Weight</Label>
                                    <div className="flex gap-2">
                                    <Input id="water-weight" type="number" value={userWeightForWater} onChange={(e) => setUserWeightForWater(e.target.value)} placeholder="e.g. 70" required />
                                    <Select value={waterWeightUnit} onValueChange={(v: 'kg' | 'lb') => setWaterWeightUnit(v)}>
                                        <SelectTrigger className="w-[80px]">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="kg">kg</SelectItem>
                                            <SelectItem value="lb">lb</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    </div>
                                </div>
                                {waterIntake !== null && (
                                    <div className="text-center p-4 bg-muted rounded-lg">
                                        <p className="text-lg">Recommended daily water intake:</p>
                                        <p className="font-bold text-primary text-2xl">{waterIntake} Liters</p>
                                    </div>
                                )}
                            </CardContent>
                            <CardFooter>
                                <Button type="submit" className="w-full">Calculate</Button>
                            </CardFooter>
                        </form>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    </div>
  );
}
