"use client";
import { useRouter } from "next/navigation";

import { Code2, Plus, Users, FileText, BarChart3, LogOut, CheckCircle, Clock } from "lucide-react";
import { signOut } from "@/lib/auth-client";
import Link from "next/link";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  image?: string | null;
}

export default function TeacherDashboard({ user }: { user: User }) {
  const stats = [
    { label: "Questions Created", value: "12", icon: FileText, color: "text-blue-400", bg: "bg-blue-500/10" },
    { label: "Total Submissions", value: "487", icon: CheckCircle, color: "text-green-400", bg: "bg-green-500/10" },
    { label: "Active Students", value: "156", icon: Users, color: "text-purple-400", bg: "bg-purple-500/10" },
    { label: "Avg Success Rate", value: "73%", icon: BarChart3, color: "text-orange-400", bg: "bg-orange-500/10" },
  ];

  const myQuestions = [
    { title: "Binary Search Implementation", difficulty: "Easy", submissions: 89, acceptance: "82%", status: "Published" },
    { title: "Graph Traversal - BFS", difficulty: "Medium", submissions: 67, acceptance: "68%", status: "Published" },
    { title: "Dynamic Programming - Knapsack", difficulty: "Hard", submissions: 34, acceptance: "45%", status: "Published" },
    { title: "Tree Algorithms", difficulty: "Medium", submissions: 0, acceptance: "0%", status: "Draft" },
  ];

  const router = useRouter();

const handleSignOut = async () => {
  await signOut();     // perform sign-out
  router.push("/");    // redirect to home page
};

  const recentSubmissions = [
    { student: "Sarah Chen", question: "Binary Search Implementation", status: "Accepted", time: "10 min ago" },
    { student: "Alex Rodriguez", question: "Graph Traversal - BFS", status: "Wrong Answer", time: "25 min ago" },
    { student: "John Smith", question: "Binary Search Implementation", status: "Accepted", time: "1 hour ago" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-white/10 bg-slate-900/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center">
                <Code2 className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                LoopUp
              </span>
            </Link>

            <nav className="flex items-center gap-6">
              <Link href="/questions" className="text-gray-300 hover:text-white transition-colors">
                All Problems
              </Link>
              <Link href="/questions/my-questions" className="text-gray-300 hover:text-white transition-colors">
                My Questions
              </Link>
              <Link href="/analytics" className="text-gray-300 hover:text-white transition-colors">
                Analytics
              </Link>
              
              <div className="flex items-center gap-3 ml-4 pl-4 border-l border-white/10">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center font-semibold text-white">
                  {user.name[0].toUpperCase()}
                </div>
                <button
  onClick={handleSignOut}
  className="p-2 text-gray-400 hover:text-white transition-colors"
  title="Sign Out"
>
  <LogOut className="w-5 h-5" />
</button>
              </div>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 py-8">
        {/* Welcome Section */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">
              Teacher Dashboard 📚
            </h1>
            <p className="text-gray-400">Manage your questions and track student progress</p>
          </div>
          <Link
            href="/questions/create"
            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg hover:from-purple-500 hover:to-pink-500 transition-all font-medium flex items-center gap-2 group"
          >
            <Plus className="w-5 h-5" />
            Create Question
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-lg ${stat.bg} flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* My Questions */}
          <div className="lg:col-span-2 p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">My Questions</h2>
              <Link href="/questions/my-questions" className="text-purple-400 hover:text-purple-300 text-sm">
                View All
              </Link>
            </div>
            <div className="space-y-3">
              {myQuestions.map((question, index) => (
                <div
                  key={index}
                  className="p-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="font-medium text-white">{question.title}</div>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      question.status === "Published" 
                        ? "bg-green-500/20 text-green-400" 
                        : "bg-yellow-500/20 text-yellow-400"
                    }`}>
                      {question.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <span className={`px-2 py-0.5 rounded text-xs ${
                      question.difficulty === "Easy" ? "bg-green-500/20 text-green-400" :
                      question.difficulty === "Medium" ? "bg-orange-500/20 text-orange-400" :
                      "bg-red-500/20 text-red-400"
                    }`}>
                      {question.difficulty}
                    </span>
                    <span>{question.submissions} submissions</span>
                    <span>{question.acceptance} acceptance</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Submissions */}
          <div className="p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
            <h2 className="text-xl font-bold text-white mb-6">Recent Activity</h2>
            <div className="space-y-4">
              {recentSubmissions.map((submission, index) => (
                <div
                  key={index}
                  className="p-4 rounded-lg bg-white/5 border border-white/10"
                >
                  <div className="font-medium text-white text-sm mb-1">{submission.student}</div>
                  <div className="text-xs text-gray-400 mb-2">{submission.question}</div>
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-medium ${
                      submission.status === "Accepted" ? "text-green-400" : "text-red-400"
                    }`}>
                      {submission.status}
                    </span>
                    <span className="text-xs text-gray-500">{submission.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
