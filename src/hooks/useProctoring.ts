"use client";

import { useEffect, useState, useCallback } from 'react';

interface ProctoringState {
  isFullscreen: boolean;
  tabSwitchCount: number;
  isTabActive: boolean;
  violations: string[];
}

interface ProctoringHook extends ProctoringState {
  enterFullscreen: () => void;
  exitFullscreen: () => void;
  resetViolations: () => void;
}

export function useProctoring(): ProctoringHook {
  const [state, setState] = useState<ProctoringState>({
    isFullscreen: false,
    tabSwitchCount: 0,
    isTabActive: true,
    violations: [],
  });

  const addViolation = useCallback((violation: string) => {
    setState(prev => ({
      ...prev,
      violations: [...prev.violations, `${new Date().toLocaleTimeString()}: ${violation}`],
    }));
  }, []);

  const enterFullscreen = useCallback(() => {
    if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.error('Error attempting to enable fullscreen:', err);
      });
    }
  }, []);

  const exitFullscreen = useCallback(() => {
    if (document.exitFullscreen) {
      document.exitFullscreen().catch((err) => {
        console.error('Error attempting to exit fullscreen:', err);
      });
    }
  }, []);

  const resetViolations = useCallback(() => {
    setState(prev => ({
      ...prev,
      violations: [],
      tabSwitchCount: 0,
    }));
  }, []);

  useEffect(() => {
    // Fullscreen change detection
    const handleFullscreenChange = () => {
      const isFullscreen = !!document.fullscreenElement;
      setState(prev => ({ ...prev, isFullscreen }));
      
      if (!isFullscreen) {
        addViolation('Exited fullscreen mode');
      }
    };

    // Tab visibility change detection
    const handleVisibilityChange = () => {
      const isTabActive = !document.hidden;
      setState(prev => {
        const newTabSwitchCount = !isTabActive && prev.isTabActive 
          ? prev.tabSwitchCount + 1 
          : prev.tabSwitchCount;
        
        return {
          ...prev,
          isTabActive,
          tabSwitchCount: newTabSwitchCount,
        };
      });

      if (!isTabActive) {
        addViolation('Switched to another tab/window');
      }
    };

    // Context menu prevention (right-click)
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      addViolation('Attempted to open context menu');
    };

    // Key combination prevention
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent common shortcuts that could be used to cheat
      const forbiddenKeys = [
        'F12', // Developer tools
        'F5',  // Refresh
        'F11', // Fullscreen toggle
      ];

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
        { alt: true, key: 'Tab' },     // Alt+Tab
      ];

      // Check if the key combination matches any forbidden combination
      const isForbidden = forbiddenKeys.some(combo => {
        return combo.key === e.key && 
               combo.ctrl === e.ctrlKey && 
               combo.shift === e.shiftKey && 
               combo.alt === e.altKey;
      });

      if (isForbidden) {
        e.preventDefault();
        addViolation(`Attempted to use forbidden key combination: ${e.key}`);
        return;
      }

      for (const combo of forbiddenCombos) {
        if (
          (combo.ctrl && e.ctrlKey) &&
          (combo.shift ? e.shiftKey : !e.shiftKey) &&
          (combo.alt ? e.altKey : !e.altKey) &&
          e.key.toLowerCase() === combo.key.toLowerCase()
        ) {
          e.preventDefault();
          addViolation(`Attempted to use forbidden key combination: ${combo.ctrl ? 'Ctrl+' : ''}${combo.shift ? 'Shift+' : ''}${combo.alt ? 'Alt+' : ''}${combo.key}`);
          return;
        }
      }
    };

    // Prevent text selection (optional - might interfere with coding)
    const handleSelectStart = (e: Event) => {
      // Allow text selection in code editor areas
      const target = e.target as HTMLElement;
      if (target.closest('.cm-editor') || target.closest('textarea') || target.closest('input')) {
        return;
      }
      e.preventDefault();
    };

    // Add event listeners
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('selectstart', handleSelectStart);

    // Cleanup
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('selectstart', handleSelectStart);
    };
  }, [addViolation]);

  return {
    ...state,
    enterFullscreen,
    exitFullscreen,
    resetViolations,
  };
}
