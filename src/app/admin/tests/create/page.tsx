"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface TestCase {
  input: string;
  output: string;
  isHidden: boolean;
}

interface Question {
  title: string;
  description: string;
  difficulty: "EASY" | "MEDIUM" | "HARD";
  timeLimit: number;
  memoryLimit: number;
  testCases: TestCase[];
}

export default function CreateTestPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [duration, setDuration] = useState(30);

  const [questions, setQuestions] = useState<Question[]>([
    {
      title: "Question 1",
      description: "",
      difficulty: "EASY",
      timeLimit: 3,
      memoryLimit: 1024,
      testCases: [{ input: "", output: "", isHidden: false }],
    },
  ]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/tests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description, duration, questions }),
    });

    const data = await res.json();
    if (res.ok) router.push(`/admin/tests/${data.id}`);
    else alert(data.error || "Failed to create test");
  };

  const updateQuestion = (
    index: number,
    field: keyof Question,
    value: string | number | "EASY" | "MEDIUM" | "HARD"
  ) => {
    const updated = [...questions];
    (updated[index][field] as any) = value;
    setQuestions(updated);
  };

  const updateTestCase = (
    qIndex: number,
    tcIndex: number,
    field: keyof TestCase,
    value: string | boolean
  ) => {
    const updated = [...questions];
    (updated[qIndex].testCases[tcIndex][field] as any) = value;
    setQuestions(updated);
  };

  const addQuestion = () =>
    setQuestions([
      ...questions,
      {
        title: `Question ${questions.length + 1}`,
        description: "",
        difficulty: "EASY",
        timeLimit: 3,
        memoryLimit: 1024,
        testCases: [{ input: "", output: "", isHidden: false }],
      },
    ]);

  const addTestCase = (qIndex: number) => {
    const updated = [...questions];
    updated[qIndex].testCases.push({ input: "", output: "", isHidden: false });
    setQuestions(updated);
  };

  return (
    <div className="min-h-screen bg-background text-foreground p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Create New Test</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Test Details */}
        <div className="grid gap-4 md:grid-cols-3">
          <input
            placeholder="Test Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="col-span-2 p-3 rounded bg-card border focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="number"
            placeholder="Duration (min)"
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
            className="p-3 rounded bg-card border focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full p-3 rounded bg-card border focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Questions */}
        {questions.map((q, qIndex) => (
          <div key={qIndex} className="p-4 border rounded-lg bg-card space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">{q.title}</h2>
              <span className="text-sm text-muted-foreground">{q.difficulty}</span>
            </div>

            <input
              placeholder="Title"
              value={q.title}
              onChange={(e) => updateQuestion(qIndex, "title", e.target.value)}
              className="w-full p-2 rounded bg-background border"
            />
            <textarea
              placeholder="Description"
              value={q.description}
              onChange={(e) => updateQuestion(qIndex, "description", e.target.value)}
              className="w-full p-2 rounded bg-background border"
            />

            <div className="flex gap-2 flex-wrap">
              <select
                value={q.difficulty}
                onChange={(e) => updateQuestion(qIndex, "difficulty", e.target.value as any)}
                className="p-2 rounded bg-background border"
              >
                <option value="EASY">EASY</option>
                <option value="MEDIUM">MEDIUM</option>
                <option value="HARD">HARD</option>
              </select>
              <input
                type="number"
                placeholder="Time Limit (sec)"
                value={q.timeLimit}
                onChange={(e) => updateQuestion(qIndex, "timeLimit", Number(e.target.value))}
                className="p-2 rounded bg-background border flex-1"
              />
              <input
                type="number"
                placeholder="Memory Limit (MB)"
                value={q.memoryLimit}
                onChange={(e) => updateQuestion(qIndex, "memoryLimit", Number(e.target.value))}
                className="p-2 rounded bg-background border flex-1"
              />
            </div>

            {/* Test Cases */}
            <div className="space-y-2">
              <h3 className="font-semibold">Test Cases</h3>
              {q.testCases.map((tc, tcIndex) => (
                <div key={tcIndex} className="p-2 border rounded bg-background space-y-2">
                  <input
                    placeholder="Input"
                    value={tc.input}
                    onChange={(e) => updateTestCase(qIndex, tcIndex, "input", e.target.value)}
                    className="w-full p-2 rounded bg-card border"
                  />
                  <input
                    placeholder="Expected Output"
                    value={tc.output}
                    onChange={(e) => updateTestCase(qIndex, tcIndex, "output", e.target.value)}
                    className="w-full p-2 rounded bg-card border"
                  />
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={tc.isHidden}
                      onChange={(e) => updateTestCase(qIndex, tcIndex, "isHidden", e.target.checked)}
                    />
                    Hidden Test
                  </label>
                </div>
              ))}
              <button
                type="button"
                onClick={() => addTestCase(qIndex)}
                className="text-blue-400 hover:underline"
              >
                + Add Test Case
              </button>
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={addQuestion}
          className="text-blue-400 hover:underline"
        >
          + Add Question
        </button>

        <button
          type="submit"
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded mt-4"
        >
          Create Test
        </button>
      </form>
    </div>
  );
}
