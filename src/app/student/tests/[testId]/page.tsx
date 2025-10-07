"use client";

import { useState, useEffect, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ProctoredTestLayout } from '@/components/layout/ProctoredTestLayout';
import { useStrictProctoring } from '@/hooks/useStrictProctoring';
import { authClient } from '@/lib/auth-client';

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

interface TestResult {
  testCaseId: string;
  passed: boolean;
  actualOutput?: string;
  error?: string;
}

interface TestSession {
  id: string;
  userId: string;
  testId: string;
  startedAt: string;
  expiresAt: string;
  isActive: boolean;
  violations: any[];
  violationCount: number;
  isTerminated: boolean;
  terminatedAt?: string;
  terminationReason?: string;
  currentQuestionIndex: number;
  timeRemaining: number;
}

export default function TestPage() {
  const params = useParams();
  const router = useRouter();
  const testId = params.testId as string;

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [code, setCode] = useState('');
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [loading, setLoading] = useState(true);
  const [testSession, setTestSession] = useState<TestSession | null>(null);
  const [error, setError] = useState<string | null>(null);

  const {
    isFullscreen,
    tabSwitchCount,
    isTabActive,
    violations,
    isTerminated,
    enterFullscreen,
    initializeSession,
    updateSession,
  } = useStrictProctoring();

  // Initialize or resume test session
  const initializeTestSession = useCallback(async () => {
    try {
      // Check if user is authenticated
      const session = await authClient.getSession();
      if (!session.data) {
        router.push('/auth/signin');
        return;
      }

      // Try to get existing session first
      const existingSessionResponse = await fetch(`/api/test-sessions?testId=${testId}`);
      
      if (existingSessionResponse.ok) {
        // Resume existing session
        const existingSession = await existingSessionResponse.json();
        setTestSession(existingSession);
        setTimeRemaining(existingSession.timeRemaining);
        setCurrentQuestionIndex(existingSession.currentQuestionIndex);
        initializeSession(existingSession.id);
        
        // Auto-enter fullscreen
        await enterFullscreen();
        
        return existingSession;
      } else if (existingSessionResponse.status === 404) {
        // Create new session
        const newSessionResponse = await fetch('/api/test-sessions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ testId }),
        });

        if (newSessionResponse.ok) {
          const newSession = await newSessionResponse.json();
          setTestSession(newSession);
          setTimeRemaining(newSession.timeRemaining);
          initializeSession(newSession.id);
          
          // Auto-enter fullscreen
          await enterFullscreen();
          
          return newSession;
        } else {
          throw new Error('Failed to create test session');
        }
      } else if (existingSessionResponse.status === 410) {
        // Session expired
        setError('Test session has expired');
        setTimeout(() => router.push('/student/dashboard'), 3000);
        return null;
      } else {
        throw new Error('Failed to initialize test session');
      }
    } catch (error) {
      console.error('Error initializing test session:', error);
      setError('Failed to initialize test session');
      setTimeout(() => router.push('/student/dashboard'), 3000);
      return null;
    }
  }, [testId, router, initializeSession, enterFullscreen]);

  // Fetch test data
  useEffect(() => {
    const fetchTestData = async () => {
      try {
        const session = await initializeTestSession();
        if (!session) return;

        const response = await fetch(`/api/tests/${testId}`);
        if (response.ok) {
          const testData = await response.json();
          setQuestions(testData.questions || []);
        } else {
          setError('Failed to fetch test data');
        }
      } catch (error) {
        console.error('Error fetching test data:', error);
        setError('Failed to fetch test data');
      } finally {
        setLoading(false);
      }
    };

    fetchTestData();
  }, [testId, initializeTestSession]);

  // Timer effect - updates every second and syncs with database
  useEffect(() => {
    if (timeRemaining <= 0 || !testSession || isTerminated) return;

    const timer = setInterval(async () => {
      setTimeRemaining((prev) => {
        const newTime = prev - 1;
        
        if (newTime <= 0) {
          // Time's up - auto submit
          handleSubmit();
          return 0;
        }

        // Update session every 10 seconds
        if (newTime % 10 === 0) {
          updateSession({
            timeRemaining: newTime,
            currentQuestionIndex,
          });
        }

        return newTime;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeRemaining, testSession, isTerminated, currentQuestionIndex, updateSession]);

  // Update session when violations change
  useEffect(() => {
    if (testSession && violations.length > 0) {
      updateSession({
        violations,
        violationCount: violations.length,
      });
    }
  }, [violations, testSession, updateSession]);

  // Terminate test if too many violations
  useEffect(() => {
    if (isTerminated) {
      setError('Test has been terminated due to violations');
      setTimeout(() => router.push('/student/dashboard'), 3000);
    }
  }, [isTerminated, router]);

  const handleCodeChange = useCallback((newCode: string) => {
    setCode(newCode);
  }, []);

  const handleRunTests = async () => {
    setIsRunning(true);
    
    // Simulate test execution
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock test results
    const currentQuestion = questions[currentQuestionIndex];
    const results: TestResult[] = currentQuestion.testCases
      .filter(tc => !tc.isHidden)
      .map((testCase) => ({
        testCaseId: testCase.id,
        passed: Math.random() > 0.3, // Random for demo
        actualOutput: Math.random() > 0.3 ? testCase.expectedOutput : 'Wrong output',
        error: Math.random() > 0.8 ? 'Runtime error' : undefined,
      }));
    
    setTestResults(results);
    setIsRunning(false);
  };

  const handleSubmit = async () => {
    if (!testSession) return;

    try {
      // Handle submission logic here
      console.log('Submitting solution:', code);
      
      // Update session with current progress
      await updateSession({
        timeRemaining,
        currentQuestionIndex,
      });
      
      // Move to next question or finish test
      if (currentQuestionIndex < questions.length - 1) {
        const nextIndex = currentQuestionIndex + 1;
        setCurrentQuestionIndex(nextIndex);
        setCode('');
        setTestResults([]);
        
        // Update session with new question index
        await updateSession({
          currentQuestionIndex: nextIndex,
        });
      } else {
        // Test completed - terminate session
        await fetch(`/api/test-sessions/${testSession.id}`, {
          method: 'DELETE',
        });
        
        alert('Test completed successfully!');
        router.push('/student/dashboard');
      }
    } catch (error) {
      console.error('Error submitting:', error);
    }
  };

  if (loading) {
    return (
      <div className="h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Initializing secure test environment...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="text-destructive text-xl mb-4">{error}</div>
          <p className="text-muted-foreground">Redirecting to dashboard...</p>
        </div>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground">No questions found for this test</p>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <ProctoredTestLayout
      question={currentQuestion}
      onCodeChange={handleCodeChange}
      onRunTests={handleRunTests}
      onSubmit={handleSubmit}
      code={code}
      testResults={testResults}
      timeRemaining={timeRemaining}
      isRunning={isRunning}
    />
  );
}