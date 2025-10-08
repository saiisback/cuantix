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

interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

interface Stats {
  totalTests: number;
  totalUsers: number;
  totalQuestions: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({
    totalTests: 0,
    totalUsers: 0,
    totalQuestions: 0,
  });
  const [latestTests, setLatestTests] = useState<Test[]>([]);
  const [latestUsers, setLatestUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const [testsRes, usersRes] = await Promise.all([
          fetch("/api/admin/tests"),
          fetch("/api/admin/users"),
        ]);

        if (!testsRes.ok || !usersRes.ok) throw new Error("Failed to fetch dashboard data");

        const testsData = await testsRes.json();
        const usersData = await usersRes.json();

        setStats({
          totalTests: testsData.length,
          totalUsers: usersData.length,
          totalQuestions: testsData.reduce((acc: number, t: any) => acc + (t.questions?.length || 0), 0),
        });

        setLatestTests(
          testsData
            .sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
            .slice(0, 4)
        );

        setLatestUsers(
          usersData
            .sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
            .slice(0, 4)
        );
      } catch (err) {
        console.error("Error fetching dashboard:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) return <div className="text-gray-300 p-10 text-center">Loading dashboard...</div>;

  return (
    <div className="p-6 bg-black min-h-screen text-gray-200">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <div className="bg-gray-900 p-6 rounded-xl shadow hover:shadow-lg transition flex flex-col items-center">
          <p className="text-gray-400">Total Tests</p>
          <p className="text-4xl font-bold">{stats.totalTests}</p>
        </div>
        <div className="bg-gray-900 p-6 rounded-xl shadow hover:shadow-lg transition flex flex-col items-center">
          <p className="text-gray-400">Total Users</p>
          <p className="text-4xl font-bold">{stats.totalUsers}</p>
        </div>
        <div className="bg-gray-900 p-6 rounded-xl shadow hover:shadow-lg transition flex flex-col items-center">
          <p className="text-gray-400">Total Questions</p>
          <p className="text-4xl font-bold">{stats.totalQuestions}</p>
        </div>
      </div>

      {/* Latest Tests */}
      <h2 className="text-2xl font-bold mb-4">Latest Tests</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-8">
        {latestTests.map((test) => (
          <Link
            key={test.id}
            href={`/admin/tests/${test.id}`}
            className="bg-gray-900 p-4 rounded-xl shadow hover:shadow-lg transition flex flex-col justify-between"
          >
            <p className="font-semibold text-lg">{test.title}</p>
            <p className="text-gray-400 text-sm">
              {test.questionsCount} Questions
            </p>
            <p className="text-gray-400 text-sm">
              Duration: {test.duration} min
            </p>
            <p className="text-gray-500 text-xs mt-2">
              Created: {new Date(test.createdAt).toLocaleDateString()}
            </p>
          </Link>
        ))}
      </div>

      {/* Latest Users */}
      <h2 className="text-2xl font-bold mb-4">Latest Users</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {latestUsers.map((user) => (
          <div
            key={user.id}
            className="bg-gray-900 p-4 rounded-xl shadow hover:shadow-lg transition flex flex-col justify-between"
          >
            <p className="font-semibold text-lg">{user.name}</p>
            <p className="text-gray-400 text-sm">{user.email}</p>
            <p className="text-gray-500 text-xs mt-2">
              Joined: {new Date(user.createdAt).toLocaleDateString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
