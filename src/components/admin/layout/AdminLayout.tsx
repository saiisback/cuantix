"use client";

import Link from "next/link";
import { Users, CheckCircle, Code } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle"; 

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <aside className="w-64 bg-muted/80 p-6 border-r border-border flex flex-col">
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Code className="w-6 h-6" />
            <h2 className="text-xl font-bold">Cuantix Admin</h2>
          </div>
          <nav className="flex flex-col gap-3">
            <Link href="/admin/dashboard" className="hover:text-primary transition-colors">Dashboard</Link>
            <Link href="/admin/tests" className="hover:text-primary transition-colors">All Tests</Link>
            <Link href="/admin/tests/create" className="hover:text-primary transition-colors">Create Test</Link>
          </nav>
        </div>
        <div className="mt-auto">
          <ThemeToggle />
        </div>
      </aside>

      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
