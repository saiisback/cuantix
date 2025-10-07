"use client";

import { Moon, Sun } from 'lucide-react';
import { useThemeSafe } from '@/lib/theme-context';
import { useEffect, useState } from 'react';

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const themeContext = useThemeSafe();
  
  useEffect(() => {
    setMounted(true);
  }, []);

  // Don't render anything on the server to avoid hydration mismatch
  if (!mounted || !themeContext) {
    return (
      <button
        className="relative p-2 rounded-lg bg-muted hover:bg-accent transition-colors"
        aria-label="Toggle theme"
        disabled
      >
        <div className="relative w-5 h-5">
          <Sun className="absolute inset-0 w-5 h-5 opacity-50" />
        </div>
      </button>
    );
  }

  const { theme, toggleTheme } = themeContext;

  return (
    <button
      onClick={toggleTheme}
      className="relative p-2 rounded-lg bg-muted hover:bg-accent transition-colors"
      aria-label="Toggle theme"
    >
      <div className="relative w-5 h-5">
        <Sun 
          className={`absolute inset-0 w-5 h-5 transition-all duration-300 ${
            theme === 'light' ? 'opacity-100 rotate-0' : 'opacity-0 rotate-90'
          }`}
        />
        <Moon 
          className={`absolute inset-0 w-5 h-5 transition-all duration-300 ${
            theme === 'dark' ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-90'
          }`}
        />
      </div>
    </button>
  );
}
