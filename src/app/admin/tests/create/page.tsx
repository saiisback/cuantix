"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateTestPage() {
  const [title, setTitle] = useState("");
  const [duration, setDuration] = useState(30);
  const [description, setDescription] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/tests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, duration, description }),
    });
    const data = await res.json();
    if (res.ok) router.push(`/admin/tests/${data.id}`);
    else alert(data.error || "Failed to create test");
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Create Test</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-2 max-w-md">
        <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} required />
        <input type="number" placeholder="Duration (min)" value={duration} onChange={e => setDuration(Number(e.target.value))} required />
        <textarea placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />
        <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded">Create</button>
      </form>
    </div>
  );
}
