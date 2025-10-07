"use client";

import CodeMirror from '@uiw/react-codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { python } from '@codemirror/lang-python';
import { java } from '@codemirror/lang-java';
import { vscodeDark } from '@uiw/codemirror-theme-vscode';
import { useTheme } from '@/lib/theme-context';

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  language?: 'javascript' | 'python' | 'java';
  readOnly?: boolean;
  fontSize?: string;
}

export function CodeEditor({ 
  value, 
  onChange, 
  language = 'javascript', 
  readOnly = false,
  fontSize = '16px'
}: CodeEditorProps) {
  const { theme } = useTheme();

  // Language support
  const getLanguageExtension = () => {
    switch (language) {
      case 'python':
        return python();
      case 'java':
        return java();
      default:
        return javascript();
    }
  };

  return (
    <div className="h-full w-full relative">
      <CodeMirror
        value={value}
        onChange={onChange}
        theme={theme === 'dark' ? vscodeDark : undefined}
        extensions={[getLanguageExtension()]}
        editable={!readOnly}
        basicSetup={{
          lineNumbers: true,
          foldGutter: true,
          dropCursor: false,
          allowMultipleSelections: false,
          indentOnInput: true,
          bracketMatching: true,
          closeBrackets: true,
          autocompletion: true,
          highlightSelectionMatches: true,
          searchKeymap: true,
        }}
        style={{
          fontSize: fontSize,
          height: '100%',
          fontFamily: 'JetBrains Mono, Fira Code, Consolas, "Courier New", monospace',
        }}
      />
    </div>
  );
}