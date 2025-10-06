"use client";
import { useRouter } from "next/navigation";

import {
  Code2,
  Users,
  FileText,
  Shield,
  LogOut,
  TrendingUp,
  AlertCircle,
} from "lucide-react";
import { signOut } from "@/lib/auth-client";
import Link from "next/link";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  image?: string | null;
}

export default function AdminDashboard({ user }: { user: User }) {
  const stats = [
    {
      label: "Total Users",
      value: "2,543",
      icon: Users,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
      change: "+12%",
    },
    {
      label: "Total Questions",
      value: "342",
      icon: FileText,
      color: "text-green-400",
      bg: "bg-green-500/10",
      change: "+8%",
    },
    {
      label: "Active Teachers",
      value: "156",
      icon: Shield,
      color: "text-purple-400",
      bg: "bg-purple-500/10",
      change: "+5%",
    },
    {
      label: "Daily Active Users",
      value: "1,234",
      icon: TrendingUp,
      color: "text-orange-400",
      bg: "bg-orange-500/10",
      change: "+15%",
    },
  ];
  const router = useRouter();

  const handleSignOut = async () => {
    await signOut(); // perform sign-out
    router.push("/"); // redirect to home page
  };

  const recentUsers = [
    {
      name: "Sarah Chen",
      email: "sarah@example.com",
      role: "Student",
      joinedAt: "2 hours ago",
    },
    {
      name: "Prof. James",
      email: "james@university.edu",
      role: "Teacher",
      joinedAt: "5 hours ago",
    },
    {
      name: "Alex Rodriguez",
      email: "alex@example.com",
      role: "Student",
      joinedAt: "1 day ago",
    },
  ];

  const platformActivity = [
    { action: "New question created", user: "Dr. Smith", time: "15 min ago" },
    { action: "User reported issue", user: "John Doe", time: "1 hour ago" },
    {
      action: "Bulk upload completed",
      user: "Prof. Wilson",
      time: "3 hours ago",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-500/10 rounded-full blur-3xl animate-pulse" />
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-white/10 bg-slate-900/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
                LoopUp Admin
              </span>
            </Link>

            <nav className="flex items-center gap-6">
              <Link
                href="/admin/users"
                className="text-gray-300 hover:text-white transition-colors"
              >
                Users
              </Link>
              <Link
                href="/admin/questions"
                className="text-gray-300 hover:text-white transition-colors"
              >
                Questions
              </Link>
              <Link
                href="/admin/analytics"
                className="text-gray-300 hover:text-white transition-colors"
              >
                Analytics
              </Link>
              <Link
                href="/admin/settings"
                className="text-gray-300 hover:text-white transition-colors"
              >
                Settings
              </Link>

              <div className="flex items-center gap-3 ml-4 pl-4 border-l border-white/10">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center font-semibold text-white">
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
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            Admin Dashboard 🛡️
          </h1>
          <p className="text-gray-400">
            Manage platform users, content, and settings
          </p>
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
                  <div
                    className={`w-12 h-12 rounded-lg ${stat.bg} flex items-center justify-center`}
                  >
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <span className="text-green-400 text-sm font-medium">
                    {stat.change}
                  </span>
                </div>
                <div className="text-3xl font-bold text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Recent Users */}
          <div className="p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">Recent Users</h2>
              <Link
                href="/admin/users"
                className="text-orange-400 hover:text-orange-300 text-sm"
              >
                View All
              </Link>
            </div>
            <div className="space-y-3">
              {recentUsers.map((user, index) => (
                <div
                  key={index}
                  className="p-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="font-medium text-white">{user.name}</div>
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        user.role === "Teacher"
                          ? "bg-purple-500/20 text-purple-400"
                          : "bg-blue-500/20 text-blue-400"
                      }`}
                    >
                      {user.role}
                    </span>
                  </div>
                  <div className="text-sm text-gray-400 mb-1">{user.email}</div>
                  <div className="text-xs text-gray-500">
                    Joined {user.joinedAt}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Platform Activity */}
          <div className="p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">
                Platform Activity
              </h2>
              <Link
                href="/admin/activity"
                className="text-orange-400 hover:text-orange-300 text-sm"
              >
                View All
              </Link>
            </div>
            <div className="space-y-4">
              {platformActivity.map((activity, index) => (
                <div
                  key={index}
                  className="p-4 rounded-lg bg-white/5 border border-white/10"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-orange-400 mt-0.5" />
                    <div className="flex-1">
                      <div className="font-medium text-white text-sm mb-1">
                        {activity.action}
                      </div>
                      <div className="text-xs text-gray-400">
                        by {activity.user}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        {activity.time}
                      </div>
                    </div>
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
