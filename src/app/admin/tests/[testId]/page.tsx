"use client";

import { useEffect, useState } from "react";

interface Question { id: string; title: string; description: string; difficulty: string; timeLimit: number; order: number; }
interface Test { id: string; title: string; duration: number; questions: Question[]; }

export default function TestPage({ params }: { params: { testId: string } }) {
  const { testId } = params;
  const [test, setTest] = useState<Test | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTest = async () => {
      const res = await fetch(`/api/admin/tests/${testId}`);
      const data = await res.json();
      setTest(res.ok ? data : null);
      setLoading(false);
    };
    fetchTest();
  }, [testId]);

  if (loading) return <div>Loading...</div>;
  if (!test) return <div>Test not found</div>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">{test.title}</h1>
      <p>Duration: {test.duration} min</p>
      <h2 className="text-2xl mt-6 mb-2">Questions</h2>
      <ul>{test.questions.map(q => <li key={q.id}>{q.order}. {q.title} ({q.difficulty})</li>)}</ul>
    </div>
  );
}
