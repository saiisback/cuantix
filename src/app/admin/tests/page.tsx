"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Test {
  id: string;
  title: string;
  duration: number;
  questionsCount: number;
  createdAt: string;
}

export default function AdminTests() {
  const [tests, setTests] = useState<Test[]>([]);

  const fetchTests = async () => {
    const res = await fetch("/api/admin/tests");
    if (res.ok) setTests(await res.json());
  };

  const deleteTest = async (id: string) => {
    if (!confirm("Are you sure you want to delete this test?")) return;

    try {
      const res = await fetch(`/api/admin/tests/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!res.ok) {
        const data = await res.json();
        alert(data.error || "Failed to delete test");
        return;
      }

      fetchTests(); // Refresh the list after deletion
    } catch (err) {
      console.error(err);
      alert("Error deleting test");
    }
  };

  useEffect(() => {
    fetchTests();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground p-10 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-4xl font-bold">Manage Tests</h1>
        <Link
          href="/admin/tests/create"
          className="px-6 py-3 bg-white text-black border border-gray-300 rounded-lg hover:bg-gray-100 transition-transform transition-colors duration-300 transform hover:scale-105 font-medium"
        >
          + Create New Test
        </Link>
      </div>

      {tests.length === 0 ? (
        <div className="text-center py-20 text-muted-foreground text-lg">
          No tests available
        </div>
      ) : (
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {tests.map((t) => (
            <div
              key={t.id}
              className="border border-gray-300 rounded-2xl p-8 hover:shadow-xl hover:border-gray-400 hover:scale-[1.03] transition-all duration-300 flex flex-col justify-between min-h-[300px]"
            >
              <div>
                <h2 className="text-3xl font-semibold mb-3 group relative inline-block cursor-pointer">
                  {t.title}
                  <span className="absolute left-0 -bottom-0.5 w-0 h-0.5 bg-black transition-all duration-300 group-hover:w-full"></span>
                </h2>
                <p className="text-base text-muted-foreground mb-1">
                  {t.questionsCount} Questions
                </p>
                <p className="text-base text-muted-foreground">
                  Created: {new Date(t.createdAt).toLocaleDateString()}
                </p>
              </div>

              <div className="flex gap-6 mt-6">
                <Link
                  href={`/admin/tests/${t.id}`}
                  className="flex-1 px-6 py-3 bg-white text-black border border-gray-300 rounded-lg hover:bg-gray-100 hover:text-black transition-all duration-300 transform hover:scale-105 text-center font-medium"
                >
                  View
                </Link>
                <button
                  onClick={() => deleteTest(t.id)}
                  className="flex-1 px-6 py-3 bg-white text-black border border-gray-300 rounded-lg hover:bg-gray-100 hover:text-black transition-all duration-300 transform hover:scale-105 font-medium"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
