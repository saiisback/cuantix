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

interface ProctoredTestLayoutProps {
  question: Question;
  onCodeChange: (code: string) => void;
  onRunTests: () => void;
  onSubmit: () => void;
  onBackToQuestions?: () => void;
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

export function ProctoredTestLayout({
  question,
  onCodeChange,
  onRunTests,
  onSubmit,
  onBackToQuestions,
  code,
  testResults = [],
  timeRemaining,
  isRunning,
}: ProctoredTestLayoutProps) {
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

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case 'easy':
        return 'text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/20';
      case 'medium':
        return 'text-yellow-600 bg-yellow-100 dark:text-yellow-400 dark:bg-yellow-900/20';
      case 'hard':
        return 'text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-900/20';
      default:
        return 'text-gray-600 bg-gray-100 dark:text-gray-400 dark:bg-gray-900/20';
    }
  };

  return (
    <div className="h-screen bg-background text-foreground flex flex-col">
      {/* Header */}
      <div className="border-b border-border bg-muted/50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          {onBackToQuestions && (
          <button
            onClick={onBackToQuestions}
            className="flex items-center gap-2 px-4 py-2 text-sm bg-secondary hover:bg-secondary/80 rounded-xl transition-all duration-300 hover:scale-105"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Questions
          </button>
          )}
          <button
            onClick={() => router.push('/student/dashboard')}
            className="flex items-center gap-2 px-4 py-2 text-sm bg-secondary hover:bg-secondary/80 rounded-xl transition-all duration-300 hover:scale-105"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </button>
          <h1 className="uk-text-title">Cuantix</h1>
          <div className="flex items-center gap-2 text-sm">
            <Clock className="w-4 h-4" />
            <span className={`font-mono ${timeRemaining < 300 ? 'text-destructive font-semibold' : ''}`}>
              {formatTime(timeRemaining)}
            </span>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          {/* Proctoring Status */}
          <div className="flex items-center gap-2">
            {!isTabActive && (
              <div className="flex items-center gap-1 text-destructive text-sm">
                <AlertTriangle className="w-4 h-4" />
                <span>Tab Inactive</span>
              </div>
            )}
            {tabSwitchCount > 0 && (
              <button
                onClick={() => setShowViolations(!showViolations)}
                className="flex items-center gap-1 text-destructive text-sm hover:bg-destructive/10 px-2 py-1 rounded"
              >
                <AlertTriangle className="w-4 h-4" />
                <span>{tabSwitchCount} violations</span>
              </button>
            )}
          </div>
          
          {/* Fullscreen Toggle */}
          <button
            onClick={isFullscreen ? exitFullscreen : enterFullscreen}
            className="flex items-center gap-2 px-3 py-1 text-sm bg-secondary hover:bg-secondary/80 rounded-md transition-colors"
            title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
          >
            {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
            {isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
          </button>
          
          <ThemeToggle />
        </div>
      </div>

      {/* Violations Panel */}
      {showViolations && violations.length > 0 && (
        <div className="bg-destructive/10 border-b border-destructive/20 p-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-semibold text-destructive">Proctoring Violations</h3>
            <button
              onClick={() => setShowViolations(false)}
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Hide
            </button>
          </div>
          <div className="space-y-1">
            {violations.slice(-5).map((violation, index) => (
              <div key={index} className="text-sm text-destructive/80">
                {violation}
              </div>
            ))}
            {violations.length > 5 && (
              <div className="text-sm text-muted-foreground">
                ... and {violations.length - 5} more violations
              </div>
            )}
          </div>
        </div>
      )}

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
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(question.difficulty)}`}>
                    {question.difficulty}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    Time Limit: {question.timeLimit} minutes
                  </span>
                </div>
              </div>

              <div className="prose prose-sm dark:prose-invert max-w-none">
                <div className="whitespace-pre-wrap">{question.description}</div>
              </div>

              {/* Test Cases */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Test Cases</h3>
                <div className="flex gap-2 mb-4">
                  {question.testCases.filter(tc => !tc.isHidden).map((testCase, index) => (
                    <button
                      key={testCase.id}
                      onClick={() => setActiveTestCase(index)}
                      className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                        activeTestCase === index
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-secondary hover:bg-secondary/80'
                      }`}
                    >
                      Case {index + 1}
                    </button>
                  ))}
                </div>

                {question.testCases.filter(tc => !tc.isHidden)[activeTestCase] && (
                  <div className="space-y-3">
                    <div>
                      <h4 className="text-sm font-semibold mb-1">Input:</h4>
                      <div className="bg-muted p-3 rounded-md font-mono text-sm">
                        {question.testCases.filter(tc => !tc.isHidden)[activeTestCase].input}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold mb-1">Expected Output:</h4>
                      <div className="bg-muted p-3 rounded-md font-mono text-sm">
                        {question.testCases.filter(tc => !tc.isHidden)[activeTestCase].expectedOutput}
                      </div>
                    </div>
                  </div>
                )}

                {/* Test Results */}
                {testResults.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold">Test Results:</h4>
                    {testResults.map((result, index) => (
                      <div
                        key={result.testCaseId}
                        className={`p-3 rounded-md border ${
                          result.passed
                            ? 'bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-800'
                            : 'bg-red-50 border-red-200 dark:bg-red-900/20 dark:border-red-800'
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          {result.passed ? (
                            <CheckCircle className="w-4 h-4 text-green-600" />
                          ) : (
                            <XCircle className="w-4 h-4 text-red-600" />
                          )}
                          <span className="text-sm font-medium">
                            Test Case {index + 1}: {result.passed ? 'Passed' : 'Failed'}
                          </span>
                        </div>
                        {result.error && (
                          <div className="text-sm text-red-600 mt-1">{result.error}</div>
                        )}
                        {!result.passed && result.actualOutput && (
                          <div className="text-sm mt-1">
                            <span className="font-medium">Your output:</span> {result.actualOutput}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Panel - Code Editor */}
          <div className="flex flex-col">
            <div className="border-b border-border p-4 bg-muted/50">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <select
                    value={selectedLanguage}
                    onChange={(e) => setSelectedLanguage(e.target.value as 'javascript' | 'python' | 'java')}
                    className="px-3 py-1 bg-background border border-border rounded-md text-sm"
                  >
                    <option value="javascript">JavaScript</option>
                    <option value="python">Python</option>
                    <option value="java">Java</option>
                  </select>
                </div>
                
                <div className="flex items-center gap-2">
                  <button
                    onClick={onRunTests}
                    disabled={isRunning}
                    className="flex items-center gap-2 px-6 py-3 bg-secondary hover:bg-secondary/80 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl text-sm font-medium transition-all duration-300 hover:scale-105 active:scale-95"
                  >
                    <Play className="w-4 h-4" />
                    {isRunning ? 'Running...' : 'Run Tests'}
                  </button>
                  <button
                    onClick={onSubmit}
                    className="flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-blue-700 text-white rounded-xl text-sm font-medium transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl"
                  >
                    <CheckCircle className="w-4 h-4" />
                    Submit
                  </button>
                </div>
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
