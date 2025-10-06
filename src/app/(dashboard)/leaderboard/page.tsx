"use client";

import { useState, useEffect } from "react";
import { Code2, Trophy, Medal, Award, TrendingUp } from "lucide-react";
import Link from "next/link";

export default function LeaderboardPage() {
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  async function fetchLeaderboard() {
    try {
      const response = await fetch("/api/leaderboard");
      const data = await response.json();
      setLeaderboard(data);
    } catch (error) {
      console.error("Error fetching leaderboard:", error);
    } finally {
      setIsLoading(false);
    }
  }

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="w-6 h-6 text-yellow-400" />;
    if (rank === 2) return <Medal className="w-6 h-6 text-gray-400" />;
    if (rank === 3) return <Award className="w-6 h-6 text-orange-400" />;
    return <span className="w-6 text-center text-gray-400 font-bold">{rank}</span>;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl animate-pulse" />
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-white/10 bg-slate-900/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-lg flex items-center justify-center">
                <Trophy className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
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
              <Link href="/leaderboard" className="text-white font-medium">
                Leaderboard
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-6xl mx-auto px-6 py-8">
        {/* Page Header */}
        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-500/10 border border-yellow-500/20 rounded-full text-sm text-yellow-400 backdrop-blur-sm mb-4">
            <Trophy className="w-4 h-4" />
            <span>Top Performers</span>
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">Leaderboard</h1>
          <p className="text-gray-400">Compete with the best coders worldwide</p>
        </div>

        {/* Top 3 Podium */}
        {!isLoading && leaderboard.length >= 3 && (
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {/* 2nd Place */}
            <div className="order-2 md:order-1">
              <div className="p-6 rounded-xl bg-gradient-to-br from-gray-500/20 to-gray-600/20 border border-gray-500/30 backdrop-blur-sm text-center">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-gray-400 to-gray-500 flex items-center justify-center text-white font-bold text-2xl">
                  {leaderboard[1].name[0]}
                </div>
                <Medal className="w-10 h-10 mx-auto mb-2 text-gray-400" />
                <h3 className="text-xl font-bold text-white mb-1">{leaderboard[1].name}</h3>
                <div className="text-3xl font-bold text-gray-400 mb-2">
                  {leaderboard[1].problemsSolved}
                </div>
                <p className="text-sm text-gray-400">problems solved</p>
                <div className="mt-4 pt-4 border-t border-gray-500/30">
                  <div className="text-sm text-gray-400">
                    {leaderboard[1].accuracy}% accuracy
                  </div>
                </div>
              </div>
            </div>

            {/* 1st Place */}
            <div className="order-1 md:order-2 md:-mt-8">
              <div className="p-6 rounded-xl bg-gradient-to-br from-yellow-500/20 to-orange-600/20 border border-yellow-500/30 backdrop-blur-sm text-center">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-white font-bold text-3xl">
                  {leaderboard[0].name[0]}
                </div>
                <Trophy className="w-12 h-12 mx-auto mb-2 text-yellow-400" />
                <h3 className="text-2xl font-bold text-white mb-1">{leaderboard[0].name}</h3>
                <div className="text-4xl font-bold text-yellow-400 mb-2">
                  {leaderboard[0].problemsSolved}
                </div>
                <p className="text-sm text-gray-400">problems solved</p>
                <div className="mt-4 pt-4 border-t border-yellow-500/30">
                  <div className="text-sm text-gray-400">
                    {leaderboard[0].accuracy}% accuracy
                  </div>
                </div>
              </div>
            </div>

            {/* 3rd Place */}
            <div className="order-3">
              <div className="p-6 rounded-xl bg-gradient-to-br from-orange-500/20 to-red-600/20 border border-orange-500/30 backdrop-blur-sm text-center">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center text-white font-bold text-2xl">
                  {leaderboard[2].name[0]}
                </div>
                <Award className="w-10 h-10 mx-auto mb-2 text-orange-400" />
                <h3 className="text-xl font-bold text-white mb-1">{leaderboard[2].name}</h3>
                <div className="text-3xl font-bold text-orange-400 mb-2">
                  {leaderboard[2].problemsSolved}
                </div>
                <p className="text-sm text-gray-400">problems solved</p>
                <div className="mt-4 pt-4 border-t border-orange-500/30">
                  <div className="text-sm text-gray-400">
                    {leaderboard[2].accuracy}% accuracy
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Full Leaderboard Table */}
        <div className="p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
          <h2 className="text-xl font-bold text-white mb-6">All Rankings</h2>

          {isLoading ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 border-4 border-yellow-500/30 border-t-yellow-500 rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-400">Loading leaderboard...</p>
            </div>
          ) : leaderboard.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <p>No data available yet. Start solving problems!</p>
            </div>
          ) : (
            <div className="space-y-2">
              {leaderboard.map((user, index) => (
                <Link
                  key={user.id}
                  href={`/profile/${user.id}`}
                  className={`flex items-center gap-4 p-4 rounded-lg transition-all hover:bg-white/10 ${
                    index < 3 ? "bg-white/5" : "bg-transparent"
                  }`}
                >
                  <div className="w-12 flex items-center justify-center">
                    {getRankIcon(user.rank)}
                  </div>

                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold">
                    {user.name[0]}
                  </div>

                  <div className="flex-1">
                    <div className="font-semibold text-white">{user.name}</div>
                    <div className="text-sm text-gray-400">{user.email}</div>
                  </div>

                  <div className="text-right">
                    <div className="text-2xl font-bold text-white">
                      {user.problemsSolved}
                    </div>
                    <div className="text-sm text-gray-400">problems</div>
                  </div>

                  <div className="text-right w-24">
                    <div className="flex items-center gap-1 text-green-400">
                      <TrendingUp className="w-4 h-4" />
                      <span className="font-medium">{user.accuracy}%</span>
                    </div>
                    <div className="text-xs text-gray-400">accuracy</div>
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