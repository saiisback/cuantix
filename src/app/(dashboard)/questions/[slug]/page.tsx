// "use client";

// import { useState, useEffect } from "react";
// import { useParams } from "next/navigation";
// import { Code2, Clock, TrendingUp, CheckCircle, ArrowLeft, Play, Send } from "lucide-react";
// import Link from "next/link";

// export default function QuestionDetailPage() {
//   const params = useParams();
//   const slug = params.slug as string;

//   const [question, setQuestion] = useState<any>(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [activeTab, setActiveTab] = useState<"description" | "submissions">("description");

//   useEffect(() => {
//     fetchQuestion();
//   }, [slug]);

//   async function fetchQuestion() {
//     try {
//       const response = await fetch(`/api/questions/${slug}`);
//       const data = await response.json();
//       setQuestion(data);
//     } catch (error) {
//       console.error("Error fetching question:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   }

//   const difficultyColors = {
//     EASY: "text-green-400 bg-green-500/10 border-green-500/20",
//     MEDIUM: "text-orange-400 bg-orange-500/10 border-orange-500/20",
//     HARD: "text-red-400 bg-red-500/10 border-red-500/20",
//   };

//   if (isLoading) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center">
//         <div className="text-center">
//           <div className="w-16 h-16 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mx-auto mb-4"></div>
//           <p className="text-gray-400">Loading problem...</p>
//         </div>
//       </div>
//     );
//   }

//   if (!question) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center">
//         <div className="text-center">
//           <p className="text-gray-400 text-xl mb-4">Problem not found</p>
//           <Link href="/questions" className="text-blue-400 hover:text-blue-300">
//             ← Back to Problems
//           </Link>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
//       {/* Background */}
//       <div className="fixed inset-0 overflow-hidden pointer-events-none">
//         <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
//         <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
//       </div>

//       {/* Header */}
//       <header className="relative z-10 border-b border-white/10 bg-slate-900/50 backdrop-blur-xl">
//         <div className="max-w-7xl mx-auto px-6 py-4">
//           <div className="flex items-center justify-between">
//             <Link href="/questions" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
//               <ArrowLeft className="w-5 h-5" />
//               <span>Back to Problems</span>
//             </Link>

//             <Link href="/" className="flex items-center gap-2">
//               <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
//                 <Code2 className="w-6 h-6 text-white" />
//               </div>
//               <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
//                 LoopUp
//               </span>
//             </Link>

//             <div className="w-32"></div>
//           </div>
//         </div>
//       </header>

//       {/* Main Content - Split View */}
//       <main className="relative z-10 h-[calc(100vh-73px)]">
//         <div className="grid lg:grid-cols-2 h-full">
//           {/* Left Panel - Problem Description */}
//           <div className="border-r border-white/10 overflow-y-auto">
//             <div className="p-6">
//               {/* Title & Stats */}
//               <div className="mb-6">
//                 <div className="flex items-center gap-3 mb-4">
//                   <h1 className="text-3xl font-bold text-white">{question.title}</h1>
//                   <span className={`px-3 py-1 rounded-lg text-sm font-medium border ${difficultyColors[question.difficulty as keyof typeof difficultyColors]}`}>
//                     {question.difficulty}
//                   </span>
//                 </div>

//                 <div className="flex items-center gap-6 text-sm text-gray-400">
//                   <div className="flex items-center gap-2">
//                     <TrendingUp className="w-4 h-4 text-green-400" />
//                     <span>{question.acceptanceRate}% Acceptance</span>
//                   </div>
//                   <div className="flex items-center gap-2">
//                     <CheckCircle className="w-4 h-4 text-blue-400" />
//                     <span>{question.totalSubmissions} Submissions</span>
//                   </div>
//                   <div className="flex items-center gap-2">
//                     <Clock className="w-4 h-4 text-orange-400" />
//                     <span>{question.timeLimit}ms</span>
//                   </div>
//                 </div>
//               </div>

//               {/* Tags */}
//               <div className="flex flex-wrap gap-2 mb-6">
//                 {question.tags.map((tag: string, index: number) => (
//                   <span
//                     key={index}
//                     className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-lg text-sm"
//                   >
//                     {tag}
//                   </span>
//                 ))}
//               </div>

//               {/* Tabs */}
//               <div className="flex gap-4 mb-6 border-b border-white/10">
//                 <button
//                   onClick={() => setActiveTab("description")}
//                   className={`pb-3 px-1 font-medium transition-colors relative ${
//                     activeTab === "description"
//                       ? "text-white"
//                       : "text-gray-400 hover:text-gray-300"
//                   }`}
//                 >
//                   Description
//                   {activeTab === "description" && (
//                     <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500"></div>
//                   )}
//                 </button>
//                 <button
//                   onClick={() => setActiveTab("submissions")}
//                   className={`pb-3 px-1 font-medium transition-colors relative ${
//                     activeTab === "submissions"
//                       ? "text-white"
//                       : "text-gray-400 hover:text-gray-300"
//                   }`}
//                 >
//                   Submissions
//                   {activeTab === "submissions" && (
//                     <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500"></div>
//                   )}
//                 </button>
//               </div>

//               {/* Content */}
//               {activeTab === "description" ? (
//                 <div className="prose prose-invert max-w-none">
//                   <div className="text-gray-300 whitespace-pre-wrap mb-8">
//                     {question.description}
//                   </div>

//                   {/* Test Cases */}
//                   {question.testCases && question.testCases.length > 0 && (
//                     <div className="mt-8">
//                       <h3 className="text-xl font-bold text-white mb-4">Example Test Cases</h3>
//                       {question.testCases.map((testCase: any, index: number) => (
//                         <div key={testCase.id} className="mb-6 p-4 rounded-lg bg-white/5 border border-white/10">
//                           <div className="font-semibold text-white mb-2">Example {index + 1}</div>
//                           <div className="space-y-2">
//                             <div>
//                               <span className="text-gray-400">Input:</span>
//                               <pre className="mt-1 p-3 bg-slate-950 rounded text-sm text-blue-400 overflow-x-auto">
//                                 {testCase.input}
//                               </pre>
//                             </div>
//                             <div>
//                               <span className="text-gray-400">Output:</span>
//                               <pre className="mt-1 p-3 bg-slate-950 rounded text-sm text-green-400 overflow-x-auto">
//                                 {testCase.output}
//                               </pre>
//                             </div>
//                           </div>
//                         </div>
//                       ))}
//                     </div>
//                   )}

//                   {/* Constraints */}
//                   <div className="mt-8 p-4 rounded-lg bg-orange-500/10 border border-orange-500/20">
//                     <h4 className="font-semibold text-orange-400 mb-2">Constraints</h4>
//                     <ul className="text-sm text-gray-300 space-y-1">
//                       <li>• Time Limit: {question.timeLimit}ms</li>
//                       <li>• Memory Limit: {question.memoryLimit}MB</li>
//                     </ul>
//                   </div>
//                 </div>
//               ) : (
//                 <div className="text-gray-400">
//                   <p>Your submission history will appear here.</p>
//                   <p className="mt-2 text-sm">Submit a solution to see your results!</p>
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Right Panel - Code Editor Placeholder */}
//           <div className="bg-slate-950/50 flex flex-col">
//             <div className="p-4 border-b border-white/10 flex items-center justify-between">
//               <div className="flex items-center gap-4">
//                 <select className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50">
//                   <option>JavaScript</option>
//                   <option>Python</option>
//                   <option>Java</option>
//                   <option>C++</option>
//                 </select>
//               </div>

//               <div className="flex items-center gap-2">
//                 <button className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm hover:bg-white/10 transition-colors flex items-center gap-2">
//                   <Play className="w-4 h-4" />
//                   Run Code
//                 </button>
//                 <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg text-white text-sm font-medium hover:from-blue-500 hover:to-purple-500 transition-all flex items-center gap-2">
//                   <Send className="w-4 h-4" />
//                   Submit
//                 </button>
//               </div>
//             </div>

//             {/* Code Editor Placeholder */}
//             <div className="flex-1 p-6 font-mono text-sm">
//               <div className="text-gray-400 text-center py-20">
//                 <Code2 className="w-16 h-16 mx-auto mb-4 text-gray-600" />
//                 <p className="text-lg mb-2">Code Editor Coming Soon</p>
//                 <p className="text-sm">This is where you'll write your solution</p>
//                 <p className="text-xs mt-4 text-gray-500">
//                   (Editor will be implemented in the final step as per your request)
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// }


"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { Code2, Clock, TrendingUp, CheckCircle, ArrowLeft, Play, Send } from "lucide-react";
import Link from "next/link";

export default function QuestionDetailPage() {
  const params = useParams();
  const slug = params.slug as string;

  const [question, setQuestion] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"description" | "submissions">("description");

  useEffect(() => {
    fetchQuestion();
  }, [slug]);

  async function fetchQuestion() {
    try {
      const response = await fetch(`/api/questions/${slug}`);
      const data = await response.json();
      setQuestion(data);
    } catch (error) {
      console.error("Error fetching question:", error);
    } finally {
      setIsLoading(false);
    }
  }

  const difficultyColors = {
    EASY: "text-green-400 bg-green-500/10 border-green-500/20",
    MEDIUM: "text-orange-400 bg-orange-500/10 border-orange-500/20",
    HARD: "text-red-400 bg-red-500/10 border-red-500/20",
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Loading problem...</p>
        </div>
      </div>
    );
  }

  if (!question) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400 text-xl mb-4">Problem not found</p>
          <Link href="/dashboard" className="text-blue-400 hover:text-blue-300">
            ← Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-white/10 bg-slate-900/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* 🔹 Changed here */}
            <Link href="/dashboard" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Dashboard</span>
            </Link>

            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Code2 className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                LoopUp
              </span>
            </Link>

            <div className="w-32"></div>
          </div>
        </div>
      </header>

      {/* Main Content - Split View */}
      <main className="relative z-10 h-[calc(100vh-73px)]">
        <div className="grid lg:grid-cols-2 h-full">
          {/* Left Panel - Problem Description */}
          <div className="border-r border-white/10 overflow-y-auto">
            <div className="p-6">
              {/* Title & Stats */}
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-4">
                  <h1 className="text-3xl font-bold text-white">{question.title}</h1>
                  <span className={`px-3 py-1 rounded-lg text-sm font-medium border ${difficultyColors[question.difficulty as keyof typeof difficultyColors]}`}>
                    {question.difficulty}
                  </span>
                </div>

                <div className="flex items-center gap-6 text-sm text-gray-400">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-green-400" />
                    <span>{question.acceptanceRate}% Acceptance</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-400" />
                    <span>{question.totalSubmissions} Submissions</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-orange-400" />
                    <span>{question.timeLimit}ms</span>
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {question.tags.map((tag: string, index: number) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-lg text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Tabs */}
              <div className="flex gap-4 mb-6 border-b border-white/10">
                <button
                  onClick={() => setActiveTab("description")}
                  className={`pb-3 px-1 font-medium transition-colors relative ${
                    activeTab === "description"
                      ? "text-white"
                      : "text-gray-400 hover:text-gray-300"
                  }`}
                >
                  Description
                  {activeTab === "description" && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500"></div>
                  )}
                </button>
                <button
                  onClick={() => setActiveTab("submissions")}
                  className={`pb-3 px-1 font-medium transition-colors relative ${
                    activeTab === "submissions"
                      ? "text-white"
                      : "text-gray-400 hover:text-gray-300"
                  }`}
                >
                  Submissions
                  {activeTab === "submissions" && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500"></div>
                  )}
                </button>
              </div>

              {/* Content */}
              {activeTab === "description" ? (
                <div className="prose prose-invert max-w-none">
                  <div className="text-gray-300 whitespace-pre-wrap mb-8">
                    {question.description}
                  </div>

                  {/* Test Cases */}
                  {question.testCases && question.testCases.length > 0 && (
                    <div className="mt-8">
                      <h3 className="text-xl font-bold text-white mb-4">Example Test Cases</h3>
                      {question.testCases.map((testCase: any, index: number) => (
                        <div key={testCase.id} className="mb-6 p-4 rounded-lg bg-white/5 border border-white/10">
                          <div className="font-semibold text-white mb-2">Example {index + 1}</div>
                          <div className="space-y-2">
                            <div>
                              <span className="text-gray-400">Input:</span>
                              <pre className="mt-1 p-3 bg-slate-950 rounded text-sm text-blue-400 overflow-x-auto">
                                {testCase.input}
                              </pre>
                            </div>
                            <div>
                              <span className="text-gray-400">Output:</span>
                              <pre className="mt-1 p-3 bg-slate-950 rounded text-sm text-green-400 overflow-x-auto">
                                {testCase.output}
                              </pre>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Constraints */}
                  <div className="mt-8 p-4 rounded-lg bg-orange-500/10 border border-orange-500/20">
                    <h4 className="font-semibold text-orange-400 mb-2">Constraints</h4>
                    <ul className="text-sm text-gray-300 space-y-1">
                      <li>• Time Limit: {question.timeLimit}ms</li>
                      <li>• Memory Limit: {question.memoryLimit}MB</li>
                    </ul>
                  </div>
                </div>
              ) : (
                <div className="text-gray-400">
                  <p>Your submission history will appear here.</p>
                  <p className="mt-2 text-sm">Submit a solution to see your results!</p>
                </div>
              )}
            </div>
          </div>

          {/* Right Panel - Code Editor Placeholder */}
          <div className="bg-slate-950/50 flex flex-col">
            <div className="p-4 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <select className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50">
                  <option>JavaScript</option>
                  <option>Python</option>
                  <option>Java</option>
                  <option>C++</option>
                </select>
              </div>

              <div className="flex items-center gap-2">
                <button className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm hover:bg-white/10 transition-colors flex items-center gap-2">
                  <Play className="w-4 h-4" />
                  Run Code
                </button>
                <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg text-white text-sm font-medium hover:from-blue-500 hover:to-purple-500 transition-all flex items-center gap-2">
                  <Send className="w-4 h-4" />
                  Submit
                </button>
              </div>
            </div>

            {/* Code Editor Placeholder */}
            <div className="flex-1 p-6 font-mono text-sm">
              <div className="text-gray-400 text-center py-20">
                <Code2 className="w-16 h-16 mx-auto mb-4 text-gray-600" />
                <p className="text-lg mb-2">Code Editor Coming Soon</p>
                <p className="text-sm">This is where you'll write your solution</p>
                <p className="text-xs mt-4 text-gray-500">
                  (Editor will be implemented in the final step as per your request)
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
