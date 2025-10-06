"use client";

import { useEffect, useState } from "react";
import { 
  Code2, Users, Trophy, Zap, ArrowRight, CheckCircle, BookOpen, Target, Sparkles 
} from "lucide-react";

export default function HomePage() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const stats = [
    { label: "Active Users", value: "2,500+", icon: Users },
    { label: "Problems Solved", value: "50K+", icon: CheckCircle },
    { label: "Teachers", value: "150+", icon: BookOpen },
    { label: "Success Rate", value: "87%", icon: Trophy },
  ];

  const features = [
    { icon: Code2, title: "Interactive Code Editor", description: "Write, test, and submit solutions with our powerful in-browser editor supporting multiple languages.", color: "from-blue-500 to-cyan-500" },
    { icon: Target, title: "Curated Problems", description: "Access hundreds of problems created by expert teachers, organized by difficulty and topics.", color: "from-purple-500 to-pink-500" },
    { icon: Trophy, title: "Competitive Leaderboards", description: "Track your progress and compete with peers on global and classroom leaderboards.", color: "from-orange-500 to-red-500" },
    { icon: Zap, title: "Real-time Feedback", description: "Get instant results with detailed test case feedback and performance metrics.", color: "from-green-500 to-emerald-500" },
  ];

  const testimonials = [
    { name: "Sarah Chen", role: "Computer Science Student", avatar: "SC", text: "CodeArena transformed how I practice coding. The problems are challenging yet achievable!" },
    { name: "Prof. James Miller", role: "CS Professor", avatar: "JM", text: "Perfect platform for managing student assignments. The analytics help me track progress effectively." },
    { name: "Alex Rodriguez", role: "Software Developer", avatar: "AR", text: "Started here as a student, now I mentor others. The community and resources are incredible." },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white overflow-hidden">

      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute w-96 h-96 bg-blue-500/10 rounded-full blur-3xl transition-all duration-300"
          style={{ left: mousePos.x / 20, top: mousePos.y / 20 }}
        />
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse-slow delay-700" />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 border-b border-white/10 backdrop-blur-xl bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Code2 className="w-6 h-6" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              CodeArena
            </span>
          </a>

          <div className="flex items-center gap-4">
            <a href="#features" className="px-4 py-2 text-gray-300 hover:text-white transition-colors">Features</a>
            <a href="#pricing" className="px-4 py-2 text-gray-300 hover:text-white transition-colors">Pricing</a>
            <a href="#about" className="px-4 py-2 text-gray-300 hover:text-white transition-colors">About</a>
            <div className="h-6 w-px bg-white/20" />
            <a href="/sign-in" className="px-4 py-2 text-gray-300 hover:text-white transition-colors">Sign In</a>
            <a href="/sign-up" className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg hover:from-blue-500 hover:to-purple-500 transition-all font-medium flex items-center gap-2 group">
              Get Started
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-32 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-sm text-blue-400 backdrop-blur-sm mb-6 mx-auto w-max">
          <Sparkles className="w-4 h-4" />
          <span>Used by 2,500+ students and teachers worldwide</span>
        </div>
        <h1 className="text-6xl md:text-7xl font-bold leading-tight mb-6">
          Master Coding Through <br />
          <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Practice & Competition
          </span>
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
          A comprehensive platform where teachers create challenges and students sharpen their skills through real-world coding problems.
        </p>
        <div className="flex items-center justify-center gap-4">
          <a href="/sign-up" className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg hover:from-blue-500 hover:to-purple-500 transition-all font-medium text-lg flex items-center gap-2 group">
            Start Coding Now
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="#features" className="px-8 py-4 border border-white/20 rounded-lg hover:bg-white/5 transition-all font-medium text-lg backdrop-blur-sm">
            Learn More
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-16">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all group">
                <Icon className="w-8 h-8 text-blue-400 mb-3 group-hover:scale-110 transition-transform" />
                <div className="text-3xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Everything You Need to Excel</h2>
          <p className="text-xl text-gray-400">Powerful features designed for both learners and educators</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div key={idx} className="group p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all hover:scale-105">
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Loved by Students & Teachers</h2>
          <p className="text-xl text-gray-400">See what our community has to say</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center font-bold">
                  {t.avatar}
                </div>
                <div>
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-sm text-gray-400">{t.role}</div>
                </div>
              </div>
              <p className="text-gray-300">{t.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="rounded-3xl bg-gradient-to-r from-blue-600 to-purple-600 p-12 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Start Your Coding Journey?</h2>
          <p className="text-xl mb-8 text-blue-100">Join thousands of students and teachers already using CodeArena</p>
          <a href="/sign-up" className="px-8 py-4 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition-all font-medium text-lg flex items-center gap-2 mx-auto group">
            Create Free Account
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-slate-900/50 backdrop-blur-xl mt-20">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <Code2 className="w-5 h-5" />
                </div>
                <span className="text-xl font-bold">CodeArena</span>
              </div>
              <p className="text-gray-400 text-sm">Empowering the next generation of programmers</p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <a href="#features" className="hover:text-white block">Features</a>
                <a href="#pricing" className="hover:text-white block">Pricing</a>
                <a href="#faq" className="hover:text-white block">FAQ</a>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <a href="#about" className="hover:text-white block">About</a>
                <a href="#blog" className="hover:text-white block">Blog</a>
                <a href="#careers" className="hover:text-white block">Careers</a>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <a href="#privacy" className="hover:text-white block">Privacy</a>
                <a href="#terms" className="hover:text-white block">Terms</a>
                <a href="#contact" className="hover:text-white block">Contact</a>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 mt-8 pt-8 text-center text-sm text-gray-400">
            © 2025 CodeArena. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
