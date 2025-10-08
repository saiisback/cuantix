"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, Code, CheckCircle, Circle } from 'lucide-react';

interface Question {
  id: string;
  title: string;
  description: string;
  difficulty: string;
  timeLimit: number;
  order: number;
}

interface QuestionListProps {
  questions: Question[];
  currentQuestionIndex: number;
  onQuestionSelect: (index: number) => void;
  timeRemaining: number;
  testTitle: string;
  onStartTest: () => void;
}

export function QuestionList({
  questions,
  currentQuestionIndex,
  onQuestionSelect,
  timeRemaining,
  testTitle,
  onStartTest,
}: QuestionListProps) {
  const [isTestStarted, setIsTestStarted] = useState(false);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'EASY':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'MEDIUM':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'HARD':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const handleStartTest = () => {
    setIsTestStarted(true);
    onStartTest();
  };

  if (!isTestStarted) {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="uk-text-hero mb-4">{testTitle}</h1>
          <p className="uk-text-body text-muted-foreground mb-6">
            Read the instructions carefully before starting the test
          </p>
            <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>Total Time: {formatTime(timeRemaining)}</span>
              </div>
              <div className="flex items-center gap-1">
                <Code className="w-4 h-4" />
                <span>{questions.length} Questions</span>
              </div>
            </div>
          </div>

          <Card className="mb-8 uk-card-elevated">
            <CardHeader>
              <CardTitle className="uk-text-title">Test Instructions</CardTitle>
            </CardHeader>
            <CardContent className="uk-space-y">
              <div className="space-y-2">
                <h4 className="font-semibold">Important Rules:</h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  <li>Once you start the test, you will be locked in fullscreen mode</li>
                  <li>Do not switch tabs or minimize the browser window</li>
                  <li>Do not use any external resources or help</li>
                  <li>Each question has a time limit - manage your time wisely</li>
                  <li>You can navigate between questions using the question list</li>
                  <li>Any attempt to exit fullscreen will result in disqualification</li>
                </ul>
              </div>
              
              <div className="space-y-2">
                <h4 className="font-semibold">Navigation:</h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  <li>Click on any question number to jump to that question</li>
                  <li>Use the "Back to Questions" button to return to this list</li>
                  <li>Submit your answer before moving to the next question</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <div className="text-center">
            <Button 
              onClick={handleStartTest}
              size="lg"
              variant="uk"
              className="uk-bounce"
            >
              Start Test
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="uk-text-display">{testTitle}</h1>
            <p className="uk-text-caption">Select a question to work on</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-mono font-bold text-primary">
              {formatTime(timeRemaining)}
            </div>
            <p className="text-sm text-muted-foreground">Time Remaining</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {questions.map((question, index) => (
            <Card 
              key={question.id}
              className={`cursor-pointer transition-all duration-300 hover:scale-105 ${
                index === currentQuestionIndex 
                  ? 'ring-2 ring-red-600 bg-red-50 animate-pulse' 
                  : 'hover:bg-muted/50 hover:shadow-lg'
              }`}
              onClick={() => onQuestionSelect(index)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Question {index + 1}</CardTitle>
                  <div className="flex items-center gap-2">
                    {index === currentQuestionIndex ? (
                      <CheckCircle className="w-5 h-5 text-primary" />
                    ) : (
                      <Circle className="w-5 h-5 text-muted-foreground" />
                    )}
                  </div>
                </div>
                <CardDescription className="line-clamp-2">
                  {question.title}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex items-center justify-between">
                  <Badge className={getDifficultyColor(question.difficulty)}>
                    {question.difficulty}
                  </Badge>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>{question.timeLimit} min</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground">
            Click on any question card to start working on it
          </p>
        </div>
      </div>
    </div>
  );
}
