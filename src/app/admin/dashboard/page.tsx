"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Stats {
  totalTests: number;
  totalUsers: number;
  activeSessions: number;
}

interface Test {
  id: string;
  title: string;
  duration: number;
  questionsCount: number;
  createdAt: string;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [recentTests, setRecentTests] = useState<Test[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      const res = await fetch("/api/admin/stats");
      if (res.ok) setStats(await res.json());
    };

    const fetchTests = async () => {
      const res = await fetch("/api/admin/tests");
      if (res.ok) setRecentTests(await res.json());
    };

    Promise.all([fetchStats(), fetchTests()]).finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="max-w-[90rem] mx-auto px-10 py-12">
        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-gradient-to-tr from-blue-600 to-blue-400 p-6 rounded-lg shadow-md flex flex-col items-center text-center">
            <h2 className="text-lg font-semibold mb-1">Total Tests</h2>
            <p className="text-3xl font-bold">{stats?.totalTests ?? 0}</p>
          </div>
          <div className="bg-gradient-to-tr from-green-600 to-green-400 p-6 rounded-lg shadow-md flex flex-col items-center text-center">
            <h2 className="text-lg font-semibold mb-1">Total Users</h2>
            <p className="text-3xl font-bold">{stats?.totalUsers ?? 0}</p>
          </div>
          <div className="bg-gradient-to-tr from-purple-600 to-purple-400 p-6 rounded-lg shadow-md flex flex-col items-center text-center">
            <h2 className="text-lg font-semibold mb-1">Active Sessions</h2>
            <p className="text-3xl font-bold">{stats?.activeSessions ?? 0}</p>
          </div>
        </div>

        {/* Manage Tests */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-semibold">Manage Tests</h2>
          <Link
            href="/admin/tests/create"
            className="px-5 py-3 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors text-lg"
          >
            + Create New Test
          </Link>
        </div>

        {/* Recent Tests */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {recentTests.length === 0 ? (
            <p className="text-muted-foreground">No tests available</p>
          ) : (
            recentTests.map((test) => (
              <div
                key={test.id}
                className="border border-border rounded-xl p-8 hover:bg-accent transition-colors"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-semibold">{test.title}</h3>
                  <span className="text-sm text-muted-foreground">{test.duration} min</span>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Created: {new Date(test.createdAt).toLocaleDateString()}
                </p>
                <Link
                  href={`/admin/tests/${test.id}`}
                  className="px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors flex items-center justify-center"
                >
                  View
                </Link>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
