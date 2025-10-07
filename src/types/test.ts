export interface User {
  id: string;
  name: string;
  email: string;
  role: 'ADMIN' | 'TEACHER' | 'STUDENT';
  createdAt: Date;
  updatedAt: Date;
}

export interface Test {
  id: string;
  title: string;
  description?: string;
  duration: number; // Duration in minutes
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  questions: Question[];
  attempts: TestAttempt[];
}

export interface Question {
  id: string;
  title: string;
  description: string;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  timeLimit: number; // Time limit in minutes
  testId: string;
  order: number;
  createdAt: Date;
  updatedAt: Date;
  testCases: TestCase[];
  submissions: Submission[];
}

export interface TestCase {
  id: string;
  questionId: string;
  input: string;
  expectedOutput: string;
  isHidden: boolean;
  createdAt: Date;
}

export interface TestAttempt {
  id: string;
  userId: string;
  testId: string;
  startedAt: Date;
  completedAt?: Date;
  score?: number;
  status: 'IN_PROGRESS' | 'COMPLETED' | 'TIMED_OUT';
}

export interface Submission {
  id: string;
  code: string;
  language: string;
  status: 'PENDING' | 'ACCEPTED' | 'WRONG_ANSWER' | 'TIME_LIMIT_EXCEEDED' | 'RUNTIME_ERROR' | 'COMPILATION_ERROR';
  userId: string;
  questionId: string;
  testAttemptId?: string;
  runtime?: number; // milliseconds
  memory?: number; // KB
  createdAt: Date;
}

export interface TestResult {
  testCaseId: string;
  passed: boolean;
  actualOutput?: string;
  error?: string;
}
