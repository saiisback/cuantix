"use client";

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { authClient } from '@/lib/auth-client';

interface AuthProviderProps {
  children: React.ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  // Public routes that don't require authentication
  const publicRoutes = ['/', '/auth/signin', '/auth/signup'];
  const isPublicRoute = publicRoutes.includes(pathname);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const session = await authClient.getSession();
        setIsAuthenticated(!!session.data);
        
        // Redirect logic
        if (!session.data && !isPublicRoute) {
          router.push('/auth/signin');
        } else if (session.data && (pathname === '/auth/signin' || pathname === '/auth/signup')) {
          router.push('/student/dashboard');
        }
      } catch (error) {
        console.error('Auth check failed:', error);
        setIsAuthenticated(false);
        
        // For network errors, don't redirect immediately - let user try to sign in
        if (error instanceof Error && error.message.includes('Failed to fetch')) {
          console.warn('Auth server not available, allowing access to sign-in page');
          if (!isPublicRoute && pathname !== '/auth/signin') {
            router.push('/auth/signin');
          }
        } else if (!isPublicRoute) {
          router.push('/auth/signin');
        }
      } finally {
        setIsLoading(false);
      }
    };

    // Add a small delay to ensure the server is ready
    const timer = setTimeout(checkAuth, 100);
    return () => clearTimeout(timer);
  }, [pathname, router, isPublicRoute]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  // Show content for public routes or authenticated users
  if (isPublicRoute || isAuthenticated) {
    return <>{children}</>;
  }

  // Show loading for protected routes while redirecting
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center">
        <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-muted-foreground">Redirecting...</p>
      </div>
    </div>
  );
}
