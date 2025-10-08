"use client";

interface Question {
  id: string;
  title: string;
  description: string;
  difficulty: string;
  timeLimit: number;
  order: number;
}

interface Props {
  question: Question;
  testId: string;
}

export default function QuestionForm({ question, testId }: Props) {
  return (
    <div className="border border-border rounded p-4 mb-4 space-y-2">
      <div>
        <label className="block mb-1 text-sm font-semibold">Title</label>
        <input
          type="text"
          value={question.title}
          className="w-full border border-border rounded px-2 py-1"
        />
      </div>

      <div>
        <label className="block mb-1 text-sm font-semibold">Description</label>
        <textarea
          value={question.description}
          className="w-full border border-border rounded px-2 py-1"
          rows={2}
        />
      </div>

      <div className="flex items-center gap-4">
        <div>
          <label className="text-sm font-semibold">Difficulty</label>
          <select value={question.difficulty} className="ml-2 border border-border rounded px-2 py-1">
            <option value="EASY">EASY</option>
            <option value="MEDIUM">MEDIUM</option>
            <option value="HARD">HARD</option>
          </select>
        </div>

        <div>
          <label className="text-sm font-semibold">Time Limit (min)</label>
          <input
            type="number"
            value={question.timeLimit}
            className="ml-2 border border-border rounded px-2 py-1 w-20"
          />
        </div>
      </div>
    </div>
  );
}
