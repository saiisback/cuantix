"use client";

import { useEffect, useState, useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';

interface Violation {
  type: string;
  timestamp: string;
  description: string;
}

interface StrictProctoringState {
  isFullscreen: boolean;
  tabSwitchCount: number;
  isTabActive: boolean;
  violations: Violation[];
  isTerminated: boolean;
  sessionId?: string;
}

interface StrictProctoringHook extends StrictProctoringState {
  enterFullscreen: () => Promise<void>;
  exitFullscreen: () => void;
  initializeSession: (sessionId: string) => void;
  updateSession: (data: any) => Promise<void>;
}

const MAX_VIOLATIONS = 10; // More reasonable limit
const VIOLATION_TYPES = {
  TAB_SWITCH: 'TAB_SWITCH',
  FULLSCREEN_EXIT: 'FULLSCREEN_EXIT',
  CONTEXT_MENU: 'CONTEXT_MENU',
  FORBIDDEN_KEY: 'FORBIDDEN_KEY',
  COPY_PASTE: 'COPY_PASTE',
  DEVELOPER_TOOLS: 'DEVELOPER_TOOLS',
} as const;

export function useStrictProctoring(): StrictProctoringHook {
  const router = useRouter();
  const [state, setState] = useState<StrictProctoringState>({
    isFullscreen: false,
    tabSwitchCount: 0,
    isTabActive: true,
    violations: [],
    isTerminated: false,
  });

  const sessionIdRef = useRef<string | undefined>(undefined);
  const violationTimeoutRef = useRef<NodeJS.Timeout | undefined>(undefined);
  const lastViolationTimeRef = useRef<number>(0);

  const addViolation = useCallback(async (type: string, description: string) => {
    // Debounce violations - don't add if same violation within 2 seconds
    const now = Date.now();
    if (now - lastViolationTimeRef.current < 2000) {
      return;
    }
    lastViolationTimeRef.current = now;

    const violation: Violation = {
      type,
      timestamp: new Date().toISOString(),
      description,
    };

    setState(prev => {
      const newViolations = [...prev.violations, violation];
      const newCount = newViolations.length;

      // Auto-terminate if max violations reached
      if (newCount >= MAX_VIOLATIONS) {
        terminateSession('EXCESSIVE_VIOLATIONS');
      }

      return {
        ...prev,
        violations: newViolations,
        tabSwitchCount: type === VIOLATION_TYPES.TAB_SWITCH ? prev.tabSwitchCount + 1 : prev.tabSwitchCount,
      };
    });

    // Update session in database
    if (sessionIdRef.current) {
      try {
        await fetch(`/api/test-sessions/${sessionIdRef.current}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            violations: [...state.violations, violation],
          }),
        });
      } catch (error) {
        console.error('Failed to update session violations:', error);
      }
    }
  }, [state.violations]);

  const terminateSession = useCallback(async (reason: string) => {
    setState(prev => ({ ...prev, isTerminated: true }));

    if (sessionIdRef.current) {
      try {
        await fetch(`/api/test-sessions/${sessionIdRef.current}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            terminate: true,
            terminationReason: reason,
          }),
        });
      } catch (error) {
        console.error('Failed to terminate session:', error);
      }
    }

    // Show termination message and redirect
    alert(`Test terminated due to: ${reason}. You will be redirected to the dashboard.`);
    
    // Clear any existing timeouts
    if (violationTimeoutRef.current) {
      clearTimeout(violationTimeoutRef.current);
    }

    // Redirect after a short delay
    setTimeout(() => {
      router.push('/student/dashboard');
    }, 2000);
  }, [router]);

  const enterFullscreen = useCallback(async (): Promise<void> => {
    try {
      if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
      }
    } catch (err) {
      console.error('Error entering fullscreen:', err);
      await addViolation(VIOLATION_TYPES.FULLSCREEN_EXIT, 'Failed to enter fullscreen mode');
    }
  }, [addViolation]);

  const exitFullscreen = useCallback(() => {
    if (document.exitFullscreen) {
      document.exitFullscreen().catch((err) => {
        console.error('Error exiting fullscreen:', err);
      });
    }
  }, []);

  const initializeSession = useCallback((sessionId: string) => {
    sessionIdRef.current = sessionId;
  }, []);

  const updateSession = useCallback(async (data: any) => {
    if (!sessionIdRef.current) return;

    try {
      await fetch(`/api/test-sessions/${sessionIdRef.current}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
    } catch (error) {
      console.error('Failed to update session:', error);
    }
  }, []);

  useEffect(() => {
    if (state.isTerminated) return;

    // Fullscreen change detection
    const handleFullscreenChange = () => {
      const isFullscreen = !!document.fullscreenElement;
      setState(prev => ({ ...prev, isFullscreen }));
      
      if (!isFullscreen && !state.isTerminated) {
        addViolation(VIOLATION_TYPES.FULLSCREEN_EXIT, 'Exited fullscreen mode');
      }
    };

    // Tab visibility change detection
    const handleVisibilityChange = () => {
      const isTabActive = !document.hidden;
      
      if (!isTabActive && !state.isTerminated) {
        addViolation(VIOLATION_TYPES.TAB_SWITCH, 'Switched to another tab/window');
      }

      setState(prev => ({ ...prev, isTabActive }));
    };

    // Context menu prevention
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      if (!state.isTerminated) {
        addViolation(VIOLATION_TYPES.CONTEXT_MENU, 'Attempted to open context menu');
      }
    };

    // Comprehensive key blocking
    const handleKeyDown = (e: KeyboardEvent) => {
      if (state.isTerminated) return;

      // Block F-keys
      const fKeys = ['F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'F11', 'F12'];
      if (fKeys.includes(e.key)) {
        e.preventDefault();
        addViolation(VIOLATION_TYPES.FORBIDDEN_KEY, `Attempted to use ${e.key}`);
        return;
      }

      // Block only the most dangerous key combinations
      const forbiddenCombos = [
        { ctrl: true, key: 'u' },      // View source
        { ctrl: true, key: 'i' },      // Developer tools
        { ctrl: true, key: 'j' },      // Console
        { ctrl: true, key: 'k' },      // Console
        { ctrl: true, key: 'r' },      // Refresh
        { ctrl: true, key: 'h' },      // History
        { ctrl: true, key: 't' },      // New tab
        { ctrl: true, key: 'n' },      // New window
        { ctrl: true, key: 'w' },      // Close tab
        { ctrl: true, shift: true, key: 'i' }, // Developer tools
        { ctrl: true, shift: true, key: 'j' }, // Console
        { ctrl: true, shift: true, key: 'c' }, // Developer tools
        { ctrl: true, shift: true, key: 'k' }, // Console
        { alt: true, key: 'Tab' },     // Alt+Tab
        { alt: true, key: 'F4' },      // Alt+F4
      ];

      for (const combo of forbiddenCombos) {
        const ctrlMatch = combo.ctrl ? e.ctrlKey : !e.ctrlKey;
        const shiftMatch = combo.shift ? e.shiftKey : !e.shiftKey;
        const altMatch = combo.alt ? e.altKey : !e.altKey;
        const keyMatch = e.key.toLowerCase() === combo.key.toLowerCase();

        if (ctrlMatch && shiftMatch && altMatch && keyMatch) {
          // Allow copy/paste in code editor
          const target = e.target as HTMLElement;
          const isInCodeEditor = target.closest('.cm-editor') || 
                                target.closest('textarea') || 
                                target.closest('input[type="text"]');
          
          if (['c', 'v', 'x'].includes(combo.key) && isInCodeEditor) {
            return; // Allow in code editor
          }

          e.preventDefault();
          e.stopPropagation();
          addViolation(
            VIOLATION_TYPES.FORBIDDEN_KEY, 
            `Attempted forbidden key combination: ${combo.ctrl ? 'Ctrl+' : ''}${combo.shift ? 'Shift+' : ''}${combo.alt ? 'Alt+' : ''}${combo.key}`
          );
          return;
        }
      }
    };

    // Prevent text selection outside code editor
    const handleSelectStart = (e: Event) => {
      const target = e.target as HTMLElement;
      const isInCodeEditor = target.closest('.cm-editor') || 
                            target.closest('textarea') || 
                            target.closest('input');
      
      if (!isInCodeEditor) {
        e.preventDefault();
      }
    };

    // Prevent drag and drop
    const handleDragStart = (e: DragEvent) => {
      e.preventDefault();
    };

    // Detect developer tools (basic detection) - made less sensitive
    const detectDevTools = () => {
      const threshold = 300; // Increased threshold
      const widthThreshold = window.outerWidth - window.innerWidth > threshold;
      const heightThreshold = window.outerHeight - window.innerHeight > threshold;
      
      // Only trigger if both width and height are significantly different
      if (widthThreshold && heightThreshold) {
        addViolation(VIOLATION_TYPES.DEVELOPER_TOOLS, 'Developer tools detected');
      }
    };

    // Prevent right-click and drag
    const handleMouseDown = (e: MouseEvent) => {
      if (e.button === 2) { // Right click
        e.preventDefault();
      }
    };

    // Add all event listeners
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown, true); // Use capture phase
    document.addEventListener('selectstart', handleSelectStart);
    document.addEventListener('dragstart', handleDragStart);
    document.addEventListener('mousedown', handleMouseDown);

    // Set up periodic dev tools detection - less frequent
    const devToolsInterval = setInterval(detectDevTools, 5000);

    // Cleanup
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown, true);
      document.removeEventListener('selectstart', handleSelectStart);
      document.removeEventListener('dragstart', handleDragStart);
      document.removeEventListener('mousedown', handleMouseDown);
      clearInterval(devToolsInterval);
    };
  }, [state.isTerminated, addViolation]);

  // Auto-enter fullscreen on mount
  useEffect(() => {
    if (!state.isTerminated && !state.isFullscreen) {
      enterFullscreen();
    }
  }, [state.isTerminated, state.isFullscreen, enterFullscreen]);

  return {
    ...state,
    enterFullscreen,
    exitFullscreen,
    initializeSession,
    updateSession,
  };
}
