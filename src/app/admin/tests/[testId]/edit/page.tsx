"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Question {
  id: string;
  title: string;
  description: string;
  difficulty: string;
  timeLimit: number;
  order: number;
}

interface Test {
  id: string;
  title: string;
  description: string;
  duration: number;
  questions: Question[];
}

export default function EditTestPage({ params }: { params: { testId: string } }) {
  const { testId } = params;
  const router = useRouter();

  const [test, setTest] = useState<Test | null>(null);
  const [loading, setLoading] = useState(true);

  // Form state for test
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [duration, setDuration] = useState(30);

  // Form state for questions
  const [questions, setQuestions] = useState<Question[]>([]);
  const [qTitle, setQTitle] = useState("");
  const [qDescription, setQDescription] = useState("");
  const [qDifficulty, setQDifficulty] = useState("EASY");
  const [qTimeLimit, setQTimeLimit] = useState(10);
  const [qOrder, setQOrder] = useState(1);

  useEffect(() => {
    const fetchTest = async () => {
      try {
        const res = await fetch(`/api/admin/tests/${testId}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to load test");
        setTest(data);
        setTitle(data.title);
        setDescription(data.description || "");
        setDuration(data.duration);
        setQuestions(data.questions || []);
        setQOrder((data.questions?.length || 0) + 1);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchTest();
  }, [testId]);

  // Update Test info
  const handleTestUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch(`/api/admin/tests/${testId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, duration }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update test");
      alert("Test updated successfully");
      setTest(data);
    } catch (err) {
      console.error(err);
      alert(err instanceof Error ? err.message : "Failed to update test");
    }
  };

  // Add Question
  const handleQuestionAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch(`/api/admin/tests/${testId}/questions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: qTitle,
          description: qDescription,
          difficulty: qDifficulty,
          timeLimit: qTimeLimit,
          order: qOrder,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to add question");
      setQuestions(prev => [...prev, data]);
      setQTitle("");
      setQDescription("");
      setQDifficulty("EASY");
      setQTimeLimit(10);
      setQOrder(prev => prev + 1);
    } catch (err) {
      console.error(err);
      alert(err instanceof Error ? err.message : "Failed to add question");
    }
  };

  // Delete Question
  const handleQuestionDelete = async (id: string) => {
    if (!confirm("Delete this question?")) return;
    try {
      const res = await fetch(`/api/admin/questions/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete question");
      setQuestions(prev => prev.filter(q => q.id !== id));
    } catch (err) {
      console.error(err);
      alert(err instanceof Error ? err.message : "Failed to delete question");
    }
  };

  if (loading) return <div>Loading...</div>;
  if (!test) return <div>Test not found</div>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Edit Test</h1>

      <form onSubmit={handleTestUpdate} className="flex flex-col gap-2 max-w-md mb-6">
        <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} required />
        <input type="number" placeholder="Duration (min)" value={duration} onChange={e => setDuration(Number(e.target.value))} required />
        <textarea placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">Update Test</button>
      </form>

      <h2 className="text-2xl mt-6 mb-2">Questions</h2>
      <ul>
        {questions.map(q => (
          <li key={q.id} className="flex justify-between mb-2">
            <span>{q.order}. {q.title} ({q.difficulty})</span>
            <button onClick={() => handleQuestionDelete(q.id)} className="bg-red-500 text-white px-2 rounded">Delete</button>
          </li>
        ))}
      </ul>

      <h2 className="text-2xl mt-6 mb-2">Add Question</h2>
      <form onSubmit={handleQuestionAdd} className="flex flex-col gap-2 max-w-md">
        <input placeholder="Title" value={qTitle} onChange={e => setQTitle(e.target.value)} required />
        <textarea placeholder="Description" value={qDescription} onChange={e => setQDescription(e.target.value)} />
        <select value={qDifficulty} onChange={e => setQDifficulty(e.target.value)}>
          <option value="EASY">EASY</option>
          <option value="MEDIUM">MEDIUM</option>
          <option value="HARD">HARD</option>
        </select>
        <input type="number" placeholder="Time Limit (min)" value={qTimeLimit} onChange={e => setQTimeLimit(Number(e.target.value))} />
        <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded">Add Question</button>
      </form>
    </div>
  );
}
