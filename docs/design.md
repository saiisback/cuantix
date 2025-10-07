# Cuantix - Coding Test Platform

## Overview
Cuantix is a monochrome coding test platform where students can take timed coding assessments. The platform features a LeetCode-style interface with problem descriptions, code editor, and test cases.

## User Journey
1. **Student Login**: Student logs into the platform
2. **Test Access**: Student sees available test links
3. **Test Start**: Student clicks on a test link to start
4. **Problem Solving**: Student sees 5 coding questions with:
   - Problem description
   - Code editor (CodeMirror)
   - Test cases section
   - Timer for each question
5. **Submission**: Student submits solutions and gets immediate feedback
6. **Results**: Student receives marks and test results

## Technical Stack
- **Frontend**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS with monochrome theme
- **Database**: PostgreSQL with Prisma ORM
- **Code Editor**: CodeMirror
- **Layout**: React Split for resizable sections
- **Theme**: Toggleable dark/light mode

## File Structure
```
src/
├── app/
│   ├── student/
│   │   ├── tests/
│   │   │   └── [testId]/
│   │   │       └── page.tsx
│   │   └── dashboard/
│   │       └── page.tsx
│   ├── api/
│   │   ├── tests/
│   │   └── submissions/
│   └── globals.css
├── components/
│   ├── editor/
│   │   └── CodeEditor.tsx
│   ├── layout/
│   │   └── TestLayout.tsx
│   └── theme/
│       └── ThemeToggle.tsx
├── lib/
│   ├── prisma.ts
│   └── theme-context.tsx
└── types/
    └── test.ts
```

## Database Schema
- **Test**: Test information with timer settings
- **Question**: Individual coding problems
- **Submission**: Student solutions
- **TestResult**: Test case results
- **User**: Student accounts

## Features
- Monochrome design with theme toggle
- Timer-based tests
- Code editor with syntax highlighting
- Real-time test case validation
- Responsive split layout
- Immediate feedback system
