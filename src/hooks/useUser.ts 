"use client";

import { useEffect, useState } from "react";
import { useSession } from "@/lib/auth-client";

interface UserWithRole {
  id: string;
  name: string;
  email: string;
  role: "STUDENT" | "TEACHER" | "ADMIN";
  image?: string | null;
  bio?: string | null;
  createdAt: Date;
}

export function useUser() {
  const { data: session, isPending: sessionPending } = useSession();
  const [user, setUser] = useState<UserWithRole | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchUser() {
      if (sessionPending) return;
      
      if (!session?.user) {
        setIsLoading(false);
        return;
      }

      try {
        const response = await fetch("/api/users/me");
        if (!response.ok) {
          throw new Error("Failed to fetch user");
        }
        const userData = await response.json();
        setUser(userData);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setIsLoading(false);
      }
    }

    fetchUser();
  }, [session, sessionPending]);

  return { user, isLoading: isLoading || sessionPending, error };
}