"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Clock, Play, CheckCircle, XCircle, User, LogOut } from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';
import { authClient } from '@/lib/auth-client';

interface Test {
  id: string;
  title: string;
  description: string;
  duration: number;
  isActive: boolean;
  createdAt: string;
}

interface TestAttempt {
  id: string;
  testId: string;
  test: Test;
  startedAt: string;
  completedAt?: string;
  score?: number;
  status: string;
}

export default function StudentDashboard() {
  const router = useRouter();
  const [tests, setTests] = useState<Test[]>([]);
  const [attempts, setAttempts] = useState<TestAttempt[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Get user session
        const session = await authClient.getSession();
        if (session.data) {
          setUser(session.data.user);
        }

        // Fetch tests
        const testsResponse = await fetch('/api/tests');
        if (testsResponse.ok) {
          const testsData = await testsResponse.json();
          setTests(testsData);
        }

        // For now, keep mock attempts data since we haven't implemented attempts API yet
        setAttempts([
          {
            id: '1',
            testId: '1',
            test: {
              id: '1',
              title: 'JavaScript Fundamentals Test',
              description: 'Test your knowledge of JavaScript basics',
              duration: 60,
              isActive: true,
              createdAt: '2024-01-15T10:00:00Z',
            },
            startedAt: '2024-01-15T10:30:00Z',
            completedAt: '2024-01-15T11:15:00Z',
            score: 85,
            status: 'COMPLETED',
          },
        ]);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleSignOut = async () => {
    try {
      await authClient.signOut();
      router.push('/');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'COMPLETED':
        return 'bg-primary/20 text-primary';
      case 'IN_PROGRESS':
        return 'bg-secondary/20 text-secondary-foreground';
      case 'TIMED_OUT':
        return 'bg-destructive/20 text-destructive';
      default:
        return 'bg-muted/20 text-muted-foreground';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border bg-muted/50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold">Cuantix</h1>
              <span className="text-muted-foreground">Student Dashboard</span>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5" />
                <span className="text-sm">{user?.name || 'User'}</span>
              </div>
              <button
                onClick={handleSignOut}
                className="flex items-center gap-2 px-3 py-1 text-sm bg-secondary hover:bg-secondary/80 rounded-md transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Available Tests</h2>
          <p className="text-muted-foreground">Select a test to begin your coding assessment</p>
        </div>

        {/* Available Tests */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {tests.map((test) => (
            <div key={test.id} className="border border-border rounded-lg p-6 hover:bg-accent transition-colors">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-semibold">{test.title}</h3>
                <span className="text-sm text-muted-foreground">
                  {test.duration} min
                </span>
              </div>
              
              <p className="text-muted-foreground mb-4">{test.description}</p>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  Created: {formatDate(test.createdAt)}
                </span>
                
                <Link
                  href={`/student/tests/${test.id}`}
                  className="px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors flex items-center gap-2"
                >
                  <Play className="w-4 h-4" />
                  Start Test
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Attempts */}
        <div>
          <h3 className="text-2xl font-bold mb-6">Recent Attempts</h3>
          
          {attempts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No test attempts yet</p>
            </div>
          ) : (
            <div className="space-y-4">
              {attempts.map((attempt) => (
                <div key={attempt.id} className="border border-border rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h4 className="text-lg font-semibold">{attempt.test.title}</h4>
                      <p className="text-sm text-muted-foreground">
                        Started: {formatDate(attempt.startedAt)}
                        {attempt.completedAt && (
                          <span> • Completed: {formatDate(attempt.completedAt)}</span>
                        )}
                      </p>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(attempt.status)}`}>
                        {attempt.status.replace('_', ' ')}
                      </span>
                      
                      {attempt.score && (
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-5 h-5 text-primary" />
                          <span className="font-semibold">{attempt.score}%</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {attempt.status === 'IN_PROGRESS' && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span>Test in progress</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
