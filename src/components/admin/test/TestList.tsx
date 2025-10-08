"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Test {
  id: string;
  title: string;
  duration: number;
}

export default function TestsPage() {
  const [tests, setTests] = useState<Test[]>([]);

  useEffect(() => {
    const fetchTests = async () => {
      const res = await fetch("/api/admin/tests");
      const data = await res.json();
      setTests(data);
    };
    fetchTests();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure?")) return;
    const res = await fetch(`/api/admin/tests/${id}`, { method: "DELETE" });
    if (res.ok) setTests(prev => prev.filter(t => t.id !== id));
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">All Tests</h1>
      <Link href="/admin/tests/create" className="bg-green-500 text-white px-4 py-2 rounded mb-4 inline-block">
        Create Test
      </Link>
      <ul>
        {tests.map(t => (
          <li key={t.id} className="flex justify-between gap-2 mb-2">
            <span>{t.title} — {t.duration} min</span>
            <div className="flex gap-2">
              <Link href={`/admin/tests/${t.id}`} className="bg-blue-500 text-white px-3 py-1 rounded">View</Link>
              <Link href={`/admin/tests/${t.id}/edit`} className="bg-yellow-500 text-white px-3 py-1 rounded">Edit</Link>
              <button onClick={() => handleDelete(t.id)} className="bg-red-500 text-white px-3 py-1 rounded">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
