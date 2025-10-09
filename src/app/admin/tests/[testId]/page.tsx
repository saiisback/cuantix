"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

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

interface Test {
  id: string;
  title: string;
  description?: string;
  duration: number;
  isActive: boolean;
  questions: Question[];
  attempts: any[];
}

export default function AdminTestPage() {
  const { testId } = useParams();
  const router = useRouter();
  const [test, setTest] = useState<Test | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTest = async () => {
      try {
        const res = await fetch(`/api/admin/tests/${testId}`);
        if (!res.ok) throw new Error("Failed to fetch test");
        const data = await res.json();
        setTest(data);
      } catch (err) {
        console.error(err);
        alert("Failed to fetch test");
      } finally {
        setLoading(false);
      }
    };
    fetchTest();
  }, [testId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
        <p>Loading test details...</p>
      </div>
    );
  }

  if (!test) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
        <p>Test not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground p-6 max-w-5xl mx-auto">
      {/* Navbar */}
      <div className="mb-6 flex items-center gap-4">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-sm text-blue-500 hover:underline"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
        <h1 className="text-3xl font-bold">{test.title}</h1>
      </div>

      {/* Test Info */}
      <div className="mb-6 p-4 bg-card rounded border border-border">
        <p className="mb-2">{test.description}</p>
        <div className="flex gap-6 text-sm">
          <span>Duration: {test.duration} min</span>
          <span>Students Attempted: {test.attempts.length}</span>
          <span>Status: {test.isActive ? "Active" : "Inactive"}</span>
        </div>
      </div>

      {/* Questions */}
      <div className="space-y-6">
        {test.questions.map((q, idx) => (
          <div key={q.id} className="p-4 bg-card rounded border border-border">
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-xl font-semibold">
                Q{idx + 1}: {q.title}
              </h2>
              <span className="text-sm text-muted-foreground">{q.difficulty}</span>
            </div>
            <p className="mb-4 text-sm">{q.description}</p>
            <div className="flex gap-6 mb-4 text-sm">
              <span>Time Limit: {q.timeLimit} sec</span>
            </div>

            {/* Test Cases */}
            <div>
              <h3 className="font-semibold mb-2">Test Cases</h3>
              {q.testCases.length === 0 ? (
                <p className="text-sm text-muted-foreground">No test cases added</p>
              ) : (
                <div className="space-y-2">
                  {q.testCases.map((tc, i) => (
                    <div key={i} className="p-2 bg-gray-800 rounded">
                      <div className="flex justify-between text-sm">
                        <span>Input:</span>
                        {tc.isHidden && <span className="text-red-400">Hidden</span>}
                      </div>
                      <pre className="bg-gray-900 p-2 rounded text-sm">{tc.input}</pre>
                      <div className="flex justify-between text-sm mt-1">
                        <span>Output:</span>
                        {tc.isHidden && <span className="text-red-400">Hidden</span>}
                      </div>
                      <pre className="bg-gray-900 p-2 rounded text-sm">{tc.expectedOutput}</pre>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
