"use client";

import Link from "next/link";
import { Code, Clock, CheckCircle, Users } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border bg-muted/50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Code className="w-8 h-8" />
              <span className="text-2xl font-bold">Cuantix</span>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h1 className="text-6xl font-bold mb-6">
          Professional <br />
          <span className="text-primary">Coding Tests</span>
        </h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Take timed coding assessments with real-time feedback. 
          Practice with industry-standard problems and improve your skills.
        </p>
        
        <div className="flex items-center justify-center gap-4">
          <Link
            href="/auth/signin"
            className="px-8 py-4 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all font-medium text-lg flex items-center gap-2"
          >
            Start Testing
            <CheckCircle className="w-5 h-5" />
          </Link>
          <Link
            href="#features"
            className="px-8 py-4 border border-border rounded-lg hover:bg-accent transition-all font-medium text-lg"
          >
            Learn More
          </Link>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Why Choose Cuantix?</h2>
          <p className="text-xl text-muted-foreground">Professional coding assessment platform</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 rounded-xl bg-muted/50 border border-border">
            <Clock className="w-12 h-12 text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">Timed Tests</h3>
            <p className="text-muted-foreground">
              Practice under time pressure with realistic test conditions
            </p>
          </div>
          
          <div className="p-6 rounded-xl bg-muted/50 border border-border">
            <CheckCircle className="w-12 h-12 text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">Real-time Feedback</h3>
            <p className="text-muted-foreground">
              Get instant results and detailed test case feedback
            </p>
          </div>
          
          <div className="p-6 rounded-xl bg-muted/50 border border-border">
            <Users className="w-12 h-12 text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">Professional Platform</h3>
            <p className="text-muted-foreground">
              Clean, distraction-free interface for focused coding
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/50 mt-20">
        <div className="max-w-7xl mx-auto px-6 py-12 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Code className="w-6 h-6" />
            <span className="text-xl font-bold">Cuantix</span>
          </div>
          <p className="text-muted-foreground">
            Professional coding test platform for students and educators
          </p>
        </div>
      </footer>
    </div>
  );
}