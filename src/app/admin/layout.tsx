"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LogOut, ArrowLeft, ArrowRight } from "lucide-react";
import { authClient } from "@/lib/auth-client";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  const handleSignOut = async () => {
    try {
      await authClient.signOut();
      router.push("/");
    } catch (err) {
      console.error("Error signing out:", err);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <header className="bg-muted/50 border-b border-border p-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-1 px-2 py-1 hover:bg-muted rounded"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
          <button
            onClick={() => router.forward()}
            className="flex items-center gap-1 px-2 py-1 hover:bg-muted rounded"
          >
            Next <ArrowRight className="w-4 h-4" />
          </button>

          <Link href="/admin/dashboard" className="text-2xl font-bold ml-4">
            Cuantix Admin
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/admin/tests" className="hover:underline">Manage Tests</Link>
          <Link href="/admin/users" className="hover:underline">Manage Users</Link>
          <ThemeToggle />
          <button
            onClick={handleSignOut}
            className="flex items-center gap-1 px-3 py-1 bg-secondary hover:bg-secondary/80 rounded transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto p-6">{children}</main>
    </div>
  );
}
