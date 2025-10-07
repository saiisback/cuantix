"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Split from 'react-split';
import { CodeEditor } from '../editor/CodeEditor';
import { ThemeToggle } from '../ThemeToggle';
import { Play, Clock, CheckCircle, XCircle, ArrowLeft, Maximize, Minimize, AlertTriangle } from 'lucide-react';
import { useProctoring } from '@/hooks/useProctoring';

interface TestCase {
  id: string;
  input: string;
  expectedOutput: string;
  isHidden: boolean;
}

interface Question {
  id: string;
  title: string;
  description: string;
  difficulty: string;
  timeLimit: number;
  testCases: TestCase[];
}

interface TestLayoutProps {
  question: Question;
  onCodeChange: (code: string) => void;
  onRunTests: () => void;
  onSubmit: () => void;
  code: string;
  testResults?: Array<{
    testCaseId: string;
    passed: boolean;
    actualOutput?: string;
    error?: string;
  }>;
  timeRemaining: number;
  isRunning: boolean;
}

export function TestLayout({
  question,
  onCodeChange,
  onRunTests,
  onSubmit,
  code,
  testResults = [],
  timeRemaining,
  isRunning,
}: TestLayoutProps) {
  const router = useRouter();
  const [selectedLanguage, setSelectedLanguage] = useState<'javascript' | 'python' | 'java'>('javascript');
  const [activeTestCase, setActiveTestCase] = useState(0);
  const [showViolations, setShowViolations] = useState(false);
  
  const {
    isFullscreen,
    tabSwitchCount,
    isTabActive,
    violations,
    enterFullscreen,
    exitFullscreen,
    resetViolations,
  } = useProctoring();

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="h-screen bg-background text-foreground flex flex-col">
      {/* Header */}
      <div className="border-b border-border bg-muted/50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold">Cuantix</h1>
          <div className="flex items-center gap-2 text-sm">
            <Clock className="w-4 h-4" />
            <span className="font-mono">{formatTime(timeRemaining)}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <select
            value={selectedLanguage}
            onChange={(e) => setSelectedLanguage(e.target.value as any)}
            className="bg-input border border-border rounded px-3 py-1 text-sm"
          >
            <option value="javascript">JavaScript</option>
            <option value="python">Python</option>
            <option value="java">Java</option>
          </select>
          <ThemeToggle />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        <Split
          sizes={[40, 60]}
          minSize={[300, 400]}
          className="flex h-full"
        >
          {/* Left Panel - Problem Description */}
          <div className="bg-muted/30 p-6 overflow-y-auto">
            <div className="space-y-4">
              <div>
                <h2 className="text-2xl font-bold mb-2">{question.title}</h2>
                <div className="flex items-center gap-2 mb-4">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    question.difficulty === 'EASY' ? 'bg-primary/20 text-primary' :
                    question.difficulty === 'MEDIUM' ? 'bg-secondary/20 text-secondary-foreground' :
                    'bg-destructive/20 text-destructive'
                  }`}>
                    {question.difficulty}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    Time Limit: {question.timeLimit} minutes
                  </span>
                </div>
              </div>
              
              <div className="prose prose-sm max-w-none">
                <div 
                  className="whitespace-pre-wrap text-foreground"
                  dangerouslySetInnerHTML={{ __html: question.description }}
                />
              </div>

              {/* Test Cases */}
              <div className="mt-8">
                <h3 className="text-lg font-semibold mb-4">Test Cases</h3>
                <div className="space-y-3">
                  {question.testCases.map((testCase, index) => {
                    const result = testResults.find(r => r.testCaseId === testCase.id);
                    return (
                      <div key={testCase.id} className="border border-border rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium">Test Case {index + 1}</span>
                          {result && (
                            <div className="flex items-center gap-1">
                              {result.passed ? (
                                <CheckCircle className="w-4 h-4 text-primary" />
                              ) : (
                                <XCircle className="w-4 h-4 text-destructive" />
                              )}
                            </div>
                          )}
                        </div>
                        
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="font-medium">Input:</span>
                            <pre className="bg-muted p-2 rounded mt-1 font-mono text-xs">
                              {testCase.input}
                            </pre>
                          </div>
                          
                          <div>
                            <span className="font-medium">Expected Output:</span>
                            <pre className="bg-muted p-2 rounded mt-1 font-mono text-xs">
                              {testCase.expectedOutput}
                            </pre>
                          </div>
                          
                          {result && !result.passed && result.actualOutput && (
                            <div>
                              <span className="font-medium">Your Output:</span>
                              <pre className="bg-destructive/10 p-2 rounded mt-1 font-mono text-xs">
                                {result.actualOutput}
                              </pre>
                            </div>
                          )}
                          
                          {result && result.error && (
                            <div>
                              <span className="font-medium text-destructive">Error:</span>
                              <pre className="bg-destructive/10 p-2 rounded mt-1 font-mono text-xs text-destructive">
                                {result.error}
                              </pre>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel - Code Editor */}
          <div className="flex flex-col">
            <div className="border-b border-border bg-muted/30 px-4 py-2 flex items-center justify-between">
              <span className="text-sm font-medium">Code Editor</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={onRunTests}
                  disabled={isRunning}
                  className="px-4 py-1 bg-primary text-primary-foreground rounded text-sm font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 flex items-center gap-2"
                >
                  <Play className="w-4 h-4" />
                  Run Tests
                </button>
                <button
                  onClick={onSubmit}
                  className="px-4 py-1 bg-secondary text-secondary-foreground rounded text-sm font-medium hover:bg-secondary/90 transition-colors"
                >
                  Submit
                </button>
              </div>
            </div>
            
            <div className="flex-1">
              <CodeEditor
                value={code}
                onChange={onCodeChange}
                language={selectedLanguage}
                fontSize="16px"
              />
            </div>
          </div>
        </Split>
      </div>
    </div>
  );
}
