"use client";

import { Code2, Trophy, Target, CheckCircle, XCircle, LogOut, Flame } from "lucide-react";
import { signOut } from "@/lib/auth-client";
import Link from "next/link";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  image?: string | null;
}

import { useStats } from "@/hooks/useStats";
import { useSubmissions } from "@/hooks/useSubmissions"; 

interface RecentSubmission {
  problem: string;
  status: "Accepted" | "Wrong Answer";
  time: string;
  difficulty: string;
  slug: string;
}

interface RecommendedProblem {
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  acceptance: string;
  tags: string[];
}

export default function StudentDashboard({ user }: { user: User }) {
  const { stats, isLoading: statsLoading } = useStats();
  const { submissions, isLoading: submissionsLoading } = useSubmissions();

  const statsData = [
    { label: "Problems Solved", value: stats?.totalSolved || "0", icon: CheckCircle, color: "text-green-400", bg: "bg-green-500/10" },
    { label: "Current Streak", value: stats?.streak ? `${stats.streak} days` : "0 days", icon: Flame, color: "text-orange-400", bg: "bg-orange-500/10" },
    { label: "Global Rank", value: stats?.rank ? `#${stats.rank}` : "-", icon: Trophy, color: "text-yellow-400", bg: "bg-yellow-500/10" },
    { label: "Accuracy", value: stats?.accuracy ? `${stats.accuracy}%` : "0%", icon: Target, color: "text-blue-400", bg: "bg-blue-500/10" },
  ];

  const recentSubmissions: RecentSubmission[] = submissions.slice(0, 4).map((sub: any) => ({
    problem: sub.question.title,
    status: sub.status === "ACCEPTED" ? "Accepted" : "Wrong Answer",
    time: formatTimeAgo(new Date(sub.createdAt)),
    difficulty: sub.question.difficulty.charAt(0) + sub.question.difficulty.slice(1).toLowerCase(),
    slug: sub.question.slug,
  }));

  function formatTimeAgo(date: Date) {
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    if (seconds < 60) return "just now";
    if (seconds < 3600) return `${Math.floor(seconds / 60)} min ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)} hours ago`;
    return `${Math.floor(seconds / 86400)} days ago`;
  }

  const recommendedProblems: RecommendedProblem[] = [
    { title: "Longest Substring", difficulty: "Medium", acceptance: "34%", tags: ["String", "Sliding Window"] },
    { title: "Container With Most Water", difficulty: "Medium", acceptance: "54%", tags: ["Array", "Two Pointers"] },
    { title: "3Sum", difficulty: "Medium", acceptance: "28%", tags: ["Array", "Sorting"] },
  ];

  const difficultyColors: Record<"Easy" | "Medium" | "Hard", string> = {
    Easy: "bg-green-500/20 text-green-400",
    Medium: "bg-orange-500/20 text-orange-400",
    Hard: "bg-red-500/20 text-red-400"
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-white/10 bg-slate-900/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Code2 className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                CodeArena
              </span>
            </Link>

            <nav className="flex items-center gap-6">
              <Link href="/questions" className="text-gray-300 hover:text-white transition-colors">
                Problems
              </Link>
              <Link href="/leaderboard" className="text-gray-300 hover:text-white transition-colors">
                Leaderboard
              </Link>
              <Link href={`/profile/${user.id}`} className="text-gray-300 hover:text-white transition-colors">
                Profile
              </Link>
              
              <div className="flex items-center gap-3 ml-4 pl-4 border-l border-white/10">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center font-semibold text-white">
                  {user.name[0].toUpperCase()}
                </div>
                <button
                  onClick={async () => {
                    await signOut();
                    window.location.href = '/';
                  }}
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
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            Welcome back, {user.name}! 👋
          </h1>
          <p className="text-gray-400">Keep up the great work. You're on a 7-day streak!</p>
        </div>

        {/* Stats Grid */}
        {statsLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[1, 2, 3, 4].map((i: number) => (
              <div key={i} className="p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 animate-pulse">
                <div className="h-12 w-12 bg-white/10 rounded-lg mb-4"></div>
                <div className="h-8 w-20 bg-white/10 rounded mb-2"></div>
                <div className="h-4 w-24 bg-white/10 rounded"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {statsData.map((stat, index: number) => {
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
        )}

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Recent Submissions */}
          <div className="lg:col-span-2 p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">Recent Submissions</h2>
              <Link href="/submissions" className="text-blue-400 hover:text-blue-300 text-sm">
                View All
              </Link>
            </div>
            <div className="space-y-3">
              {recentSubmissions.map((submission: RecentSubmission, index: number) => (
                <div
                  key={index}
                  className="p-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {submission.status === "Accepted" ? (
                        <CheckCircle className="w-5 h-5 text-green-400" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-400" />
                      )}
                      <div>
                        <div className="font-medium text-white">{submission.problem}</div>
                        <div className="text-sm text-gray-400 flex items-center gap-2">
                          <span className={`px-2 py-0.5 rounded text-xs ${difficultyColors[submission.difficulty as keyof typeof difficultyColors]}`}>
                            {submission.difficulty}
                          </span>
                          <span>•</span>
                          <span>{submission.time}</span>
                        </div>
                      </div>
                    </div>
                    <span
                      className={`text-sm font-medium ${
                        submission.status === "Accepted" ? "text-green-400" : "text-red-400"
                      }`}
                    >
                      {submission.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Problems */}
          <div className="p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
            <h2 className="text-xl font-bold text-white mb-6">Recommended for You</h2>
            <div className="space-y-4">
              {recommendedProblems.map((problem: RecommendedProblem, index: number) => (
                <div
                  key={index}
                  className="p-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-all cursor-pointer"
                >
                  <div className="font-medium text-white mb-2">{problem.title}</div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`px-2 py-0.5 rounded text-xs ${difficultyColors[problem.difficulty]}`}>
                      {problem.difficulty}
                    </span>
                    <span className="text-xs text-gray-400">{problem.acceptance} acceptance</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {problem.tags.map((tag: string, i: number) => (
                      <span key={i} className="px-2 py-0.5 bg-blue-500/20 text-blue-400 rounded text-xs">
                        {tag}
                      </span>
                    ))}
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
