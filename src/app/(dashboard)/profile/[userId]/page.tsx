"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { Code2, Calendar, Trophy, Target, CheckCircle, XCircle, Clock } from "lucide-react";
import Link from "next/link";

export default function ProfilePage() {
  const params = useParams();
  const userId = params.userId as string;

  const [profileData, setProfileData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, [userId]);

  async function fetchProfile() {
    try {
      const response = await fetch(`/api/profile/${userId}`);
      const data = await response.json();
      setProfileData(data);
    } catch (error) {
      console.error("Error fetching profile:", error);
    } finally {
      setIsLoading(false);
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (!profileData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400 text-xl mb-4">User not found</p>
          <Link href="/leaderboard" className="text-blue-400 hover:text-blue-300">
            ← Back to Leaderboard
          </Link>
        </div>
      </div>
    );
  }

  const { user, stats, recentSubmissions } = profileData;

  const difficultyColors = {
    EASY: "text-green-400 bg-green-500/10",
    MEDIUM: "text-orange-400 bg-orange-500/10",
    HARD: "text-red-400 bg-red-500/10",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Background */}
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
              <Link href="/dashboard" className="text-gray-300 hover:text-white transition-colors">
                Dashboard
              </Link>
              <Link href="/questions" className="text-gray-300 hover:text-white transition-colors">
                Problems
              </Link>
              <Link href="/leaderboard" className="text-gray-300 hover:text-white transition-colors">
                Leaderboard
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-6xl mx-auto px-6 py-8">
        {/* Profile Header */}
        <div className="p-8 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 mb-8">
          <div className="flex items-start gap-6">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-4xl">
              {user.name[0]}
            </div>

            <div className="flex-1">
              <h1 className="text-3xl font-bold text-white mb-2">{user.name}</h1>
              <p className="text-gray-400 mb-4">{user.email}</p>
              {user.bio && <p className="text-gray-300">{user.bio}</p>}
              
              <div className="flex items-center gap-4 mt-4 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>Joined {new Date(user.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-lg text-xs font-medium">
                  {user.role}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-lg bg-green-500/10 flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-400" />
              </div>
            </div>
            <div className="text-3xl font-bold text-white mb-1">{stats.totalSolved}</div>
            <div className="text-sm text-gray-400">Problems Solved</div>
          </div>

          <div className="p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center">
                <Target className="w-6 h-6 text-blue-400" />
              </div>
            </div>
            <div className="text-3xl font-bold text-white mb-1">{stats.accuracy}%</div>
            <div className="text-sm text-gray-400">Accuracy</div>
          </div>

          <div className="p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center">
                <Trophy className="w-6 h-6 text-purple-400" />
              </div>
            </div>
            <div className="text-3xl font-bold text-white mb-1">{stats.totalSubmissions}</div>
            <div className="text-sm text-gray-400">Total Submissions</div>
          </div>

          <div className="p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-lg bg-orange-500/10 flex items-center justify-center">
                <Clock className="w-6 h-6 text-orange-400" />
              </div>
            </div>
            <div className="text-3xl font-bold text-white mb-1">{stats.acceptedSubmissions}</div>
            <div className="text-sm text-gray-400">Accepted</div>
          </div>
        </div>

        {/* Difficulty Breakdown */}
        <div className="p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 mb-8">
          <h2 className="text-xl font-bold text-white mb-6">Problems by Difficulty</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-green-400 font-medium">Easy</span>
                <span className="text-white font-bold">{stats.difficultyBreakdown.easy}</span>
              </div>
              <div className="h-2 bg-slate-900 rounded-full overflow-hidden">
                <div
                  className="h-full bg-green-500"
                  style={{
                    width: `${(stats.difficultyBreakdown.easy / stats.totalSolved) * 100 || 0}%`,
                  }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-orange-400 font-medium">Medium</span>
                <span className="text-white font-bold">{stats.difficultyBreakdown.medium}</span>
              </div>
              <div className="h-2 bg-slate-900 rounded-full overflow-hidden">
                <div
                  className="h-full bg-orange-500"
                  style={{
                    width: `${(stats.difficultyBreakdown.medium / stats.totalSolved) * 100 || 0}%`,
                  }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-red-400 font-medium">Hard</span>
                <span className="text-white font-bold">{stats.difficultyBreakdown.hard}</span>
              </div>
              <div className="h-2 bg-slate-900 rounded-full overflow-hidden">
                <div
                  className="h-full bg-red-500"
                  style={{
                    width: `${(stats.difficultyBreakdown.hard / stats.totalSolved) * 100 || 0}%`,
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Submissions */}
        <div className="p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
          <h2 className="text-xl font-bold text-white mb-6">Recent Submissions</h2>
          {recentSubmissions.length === 0 ? (
            <p className="text-gray-400 text-center py-8">No submissions yet</p>
          ) : (
            <div className="space-y-3">
              {recentSubmissions.map((submission: any) => (
                <Link
                  key={submission.id}
                  href={`/questions/${submission.question.slug}`}
                  className="block p-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {submission.status === "ACCEPTED" ? (
                        <CheckCircle className="w-5 h-5 text-green-400" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-400" />
                      )}
                      <div>
                        <div className="font-medium text-white">{submission.question.title}</div>
                        <div className="text-sm text-gray-400 flex items-center gap-2">
                          <span className={`px-2 py-0.5 rounded text-xs ${
                            difficultyColors[submission.question.difficulty as keyof typeof difficultyColors]
                          }`}>
                            {submission.question.difficulty}
                          </span>
                          <span>•</span>
                          <span>{new Date(submission.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                    <span className={`text-sm font-medium ${
                      submission.status === "ACCEPTED" ? "text-green-400" : "text-red-400"
                    }`}>
                      {submission.status}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}