// "use client";

// import { useState, useEffect } from "react";
// import { Code2, Plus, Edit, Trash2, Eye, EyeOff } from "lucide-react";
// import Link from "next/link";
// import { useUser } from "@/hooks/useUser";
// import { useRouter } from "next/navigation";

// export default function MyQuestionsPage() {
//   const { user, isLoading: userLoading } = useUser();
//   const router = useRouter();
//   const [questions, setQuestions] = useState<any[]>([]);
//   const [isLoading, setIsLoading] = useState(true);

//   useEffect(() => {
//     if (!userLoading && user) {
//       if (user.role !== "TEACHER" && user.role !== "ADMIN") {
//         router.push("/dashboard");
//         return;
//       }
//       fetchMyQuestions();
//     }
//   }, [user, userLoading]);

//   async function fetchMyQuestions() {
//     try {
//       const response = await fetch("/api/questions/my-questions");
//       const data = await response.json();
//       setQuestions(data);
//     } catch (error) {
//       console.error("Error fetching questions:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   }

//   async function handleDelete(questionId: string) {
//     if (!confirm("Are you sure you want to delete this question?")) return;

//     try {
//       const response = await fetch(`/api/questions/${questionId}`, {
//         method: "DELETE",
//       });

//       if (response.ok) {
//         setQuestions(questions.filter((q) => q.id !== questionId));
//       } else {
//         alert("Failed to delete question");
//       }
//     } catch (error) {
//       console.error("Error deleting question:", error);
//       alert("Failed to delete question");
//     }
//   }

//   async function toggleStatus(questionId: string, currentStatus: string) {
//     const newStatus = currentStatus === "PUBLISHED" ? "DRAFT" : "PUBLISHED";

//     try {
//       const response = await fetch(`/api/questions/${questionId}/status`, {
//         method: "PATCH",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ status: newStatus }),
//       });

//       if (response.ok) {
//         setQuestions(
//           questions.map((q) =>
//             q.id === questionId ? { ...q, status: newStatus } : q
//           )
//         );
//       } else {
//         alert("Failed to update status");
//       }
//     } catch (error) {
//       console.error("Error updating status:", error);
//       alert("Failed to update status");
//     }
//   }

//   const difficultyColors = {
//     EASY: "text-green-400 bg-green-500/10 border-green-500/20",
//     MEDIUM: "text-orange-400 bg-orange-500/10 border-orange-500/20",
//     HARD: "text-red-400 bg-red-500/10 border-red-500/20",
//   };

//   if (userLoading || isLoading) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center">
//         <div className="text-center">
//           <div className="w-16 h-16 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin mx-auto mb-4"></div>
//           <p className="text-gray-400">Loading your questions...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
//       {/* Background */}
//       <div className="fixed inset-0 overflow-hidden pointer-events-none">
//         <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
//         <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse" />
//       </div>

//       {/* Header */}
//       <header className="relative z-10 border-b border-white/10 bg-slate-900/50 backdrop-blur-xl">
//         <div className="max-w-7xl mx-auto px-6 py-4">
//           <div className="flex items-center justify-between">
//             <Link href="/" className="flex items-center gap-2">
//               <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center">
//                 <Code2 className="w-6 h-6 text-white" />
//               </div>
//               <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
//                 Goal
//               </span>
//             </Link>

//             <nav className="flex items-center gap-6">
//               <Link href="/dashboard" className="text-gray-300 hover:text-white transition-colors">
//                 Dashboard
//               </Link>
//               <Link href="/questions" className="text-gray-300 hover:text-white transition-colors">
//                 All Problems
//               </Link>
//               <Link href="/questions/my-questions" className="text-white font-medium">
//                 My Questions
//               </Link>
//             </nav>
//           </div>
//         </div>
//       </header>

//       {/* Main Content */}
//       <main className="relative z-10 max-w-7xl mx-auto px-6 py-8">
//         {/* Page Header */}
//         <div className="mb-8 flex items-center justify-between">
//           <div>
//             <h1 className="text-3xl font-bold text-white mb-2">My Questions</h1>
//             <p className="text-gray-400">
//               Manage your created problems ({questions.length} total)
//             </p>
//           </div>
//           <Link
//             href="/questions/create"
//             className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg hover:from-purple-500 hover:to-pink-500 transition-all font-medium flex items-center gap-2 group"
//           >
//             <Plus className="w-5 h-5" />
//             Create Question
//           </Link>
//         </div>

//         {/* Questions List */}
//         {questions.length === 0 ? (
//           <div className="text-center py-20">
//             <Code2 className="w-20 h-20 mx-auto mb-4 text-gray-600" />
//             <h3 className="text-xl font-semibold text-white mb-2">
//               No questions yet
//             </h3>
//             <p className="text-gray-400 mb-6">
//               Create your first question to get started
//             </p>
//             <Link
//               href="/questions/create"
//               className="inline-flex px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg hover:from-purple-500 hover:to-pink-500 transition-all font-medium items-center gap-2"
//             >
//               <Plus className="w-5 h-5" />
//               Create Question
//             </Link>
//           </div>
//         ) : (
//           <div className="space-y-4">
//             {questions.map((question) => (
//               <div
//                 key={question.id}
//                 className="p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all"
//               >
//                 <div className="flex items-start justify-between mb-4">
//                   <div className="flex-1">
//                     <div className="flex items-center gap-3 mb-2">
//                       <Link
//                         href={`/questions/${question.slug}`}
//                         className="text-xl font-semibold text-white hover:text-purple-400 transition-colors"
//                       >
//                         {question.title}
//                       </Link>
//                       <span
//                         className={`px-3 py-1 rounded-lg text-xs font-medium border ${
//                           difficultyColors[
//                             question.difficulty as keyof typeof difficultyColors
//                           ]
//                         }`}
//                       >
//                         {question.difficulty}
//                       </span>
//                       <span
//                         className={`px-3 py-1 rounded-lg text-xs font-medium ${
//                           question.status === "PUBLISHED"
//                             ? "bg-green-500/20 text-green-400"
//                             : "bg-yellow-500/20 text-yellow-400"
//                         }`}
//                       >
//                         {question.status}
//                       </span>
//                     </div>

//                     <p className="text-gray-400 text-sm mb-3 line-clamp-2">
//                       {question.description.substring(0, 150)}...
//                     </p>

//                     <div className="flex flex-wrap gap-2 mb-3">
//                       {question.tags.slice(0, 5).map((tag: string, index: number) => (
//                         <span
//                           key={index}
//                           className="px-2 py-1 bg-purple-500/20 text-purple-400 rounded text-xs"
//                         >
//                           {tag}
//                         </span>
//                       ))}
//                     </div>

//                     <div className="flex items-center gap-6 text-sm text-gray-400">
//                       <div>
//                         <span className="font-medium text-white">
//                           {question.totalSubmissions}
//                         </span>{" "}
//                         submissions
//                       </div>
//                       <div>
//                         <span className="font-medium text-white">
//                           {question.acceptanceRate}%
//                         </span>{" "}
//                         acceptance
//                       </div>
//                       <div>
//                         <span className="font-medium text-white">
//                           {question._count?.testCases || 0}
//                         </span>{" "}
//                         test cases
//                       </div>
//                     </div>
//                   </div>

//                   <div className="flex items-center gap-2 ml-4">
//                     <button
//                       onClick={() => toggleStatus(question.id, question.status)}
//                       className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-all"
//                       title={
//                         question.status === "PUBLISHED"
//                           ? "Unpublish"
//                           : "Publish"
//                       }
//                     >
//                       {question.status === "PUBLISHED" ? (
//                         <Eye className="w-5 h-5" />
//                       ) : (
//                         <EyeOff className="w-5 h-5" />
//                       )}
//                     </button>
//                     <Link
//                       href={`/questions/${question.slug}/edit`}
//                       className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-all"
//                       title="Edit"
//                     >
//                       <Edit className="w-5 h-5" />
//                     </Link>
//                     <button
//                       onClick={() => handleDelete(question.id)}
//                       className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-all"
//                       title="Delete"
//                     >
//                       <Trash2 className="w-5 h-5" />
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </main>
//     </div>
//   );
// }
// //del












// "use client";

// import { useState, useEffect } from "react";
// import { Code2, Plus, Edit, Trash2, Eye, EyeOff, Archive } from "lucide-react";
// import Link from "next/link";
// import { useUser } from "@/hooks/useUser";
// import { useRouter } from "next/navigation";

// export default function MyQuestionsPage() {
//   const { user, isLoading: userLoading } = useUser();
//   const router = useRouter();
//   const [questions, setQuestions] = useState<any[]>([]);
//   const [deletedQuestions, setDeletedQuestions] = useState<any[]>([]);
//   const [isLoading, setIsLoading] = useState(true);

//   useEffect(() => {
//     if (!userLoading && user) {
//       if (user.role !== "TEACHER" && user.role !== "ADMIN") {
//         router.push("/dashboard");
//         return;
//       }
//       fetchMyQuestions();
//     }
//   }, [user, userLoading]);

//   async function fetchMyQuestions() {
//     try {
//       const response = await fetch("/api/questions/my-questions");
//       const data = await response.json();
//       setQuestions(data);
//     } catch (error) {
//       console.error("Error fetching questions:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   }

//   async function handleDelete(questionId: string) {
//     if (!confirm("Are you sure you want to delete this question?")) return;

//     try {
//       const response = await fetch(`/api/questions/${questionId}`, {
//         method: "DELETE",
//       });

//       if (response.ok) {
//         const deletedQuestion = questions.find(q => q.id === questionId);
//         if (deletedQuestion) {
//           setDeletedQuestions(prev => [deletedQuestion, ...prev]);
//         }
//         setQuestions(questions.filter(q => q.id !== questionId));
//       } else {
//         alert("Failed to delete question");
//       }
//     } catch (error) {
//       console.error("Error deleting question:", error);
//       alert("Failed to delete question");
//     }
//   }

//   async function toggleStatus(questionId: string, currentStatus: string) {
//     const newStatus = currentStatus === "PUBLISHED" ? "DRAFT" : "PUBLISHED";

//     try {
//       const response = await fetch(`/api/questions/${questionId}/status`, {
//         method: "PATCH",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ status: newStatus }),
//       });

//       if (response.ok) {
//         setQuestions(
//           questions.map((q) =>
//             q.id === questionId ? { ...q, status: newStatus } : q
//           )
//         );
//       } else {
//         alert("Failed to update status");
//       }
//     } catch (error) {
//       console.error("Error updating status:", error);
//       alert("Failed to update status");
//     }
//   }

//   const difficultyColors = {
//     EASY: "text-green-400 bg-green-500/10 border-green-500/20",
//     MEDIUM: "text-orange-400 bg-orange-500/10 border-orange-500/20",
//     HARD: "text-red-400 bg-red-500/10 border-red-500/20",
//   };

//   if (userLoading || isLoading) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center">
//         <div className="text-center">
//           <div className="w-16 h-16 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin mx-auto mb-4"></div>
//           <p className="text-gray-400">Loading your questions...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
//       {/* Background */}
//       <div className="fixed inset-0 overflow-hidden pointer-events-none">
//         <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
//         <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse" />
//       </div>

//       {/* Header */}
//       <header className="relative z-10 border-b border-white/10 bg-slate-900/50 backdrop-blur-xl">
//         <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
//           <Link href="/" className="flex items-center gap-2">
//             <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center">
//               <Code2 className="w-6 h-6 text-white" />
//             </div>
//             <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
//               Goal
//             </span>
//           </Link>

//           <nav className="flex items-center gap-6">
//             <Link href="/dashboard" className="text-gray-300 hover:text-white transition-colors">
//               Dashboard
//             </Link>
//             <Link href="/questions" className="text-gray-300 hover:text-white transition-colors">
//               All Problems
//             </Link>
//             <Link href="/questions/my-questions" className="text-white font-medium">
//               My Questions
//             </Link>
//           </nav>
//         </div>
//       </header>

//       <main className="relative z-10 max-w-7xl mx-auto px-6 py-8">
//         {/* Page Header */}
//         <div className="mb-8 flex items-center justify-between">
//           <div>
//             <h1 className="text-3xl font-bold text-white mb-2">My Questions</h1>
//             <p className="text-gray-400">
//               Manage your created problems ({questions.length} total)
//             </p>
//           </div>
//           <Link
//             href="/questions/create"
//             className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg hover:from-purple-500 hover:to-pink-500 transition-all font-medium flex items-center gap-2"
//           >
//             <Plus className="w-5 h-5" />
//             Create Question
//           </Link>
//         </div>

//         {/* Active Questions */}
//         {questions.length === 0 ? (
//           <div className="text-center py-20">
//             <Code2 className="w-20 h-20 mx-auto mb-4 text-gray-600" />
//             <h3 className="text-xl font-semibold text-white mb-2">
//               No questions yet
//             </h3>
//             <p className="text-gray-400 mb-6">
//               Create your first question to get started
//             </p>
//             <Link
//               href="/questions/create"
//               className="inline-flex px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg hover:from-purple-500 hover:to-pink-500 transition-all font-medium items-center gap-2"
//             >
//               <Plus className="w-5 h-5" />
//               Create Question
//             </Link>
//           </div>
//         ) : (
//           <div className="space-y-4">
//             {questions.map((question) => (
//               <div
//                 key={question.id}
//                 className="p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all"
//               >
//                 <div className="flex items-start justify-between mb-4">
//                   <div className="flex-1">
//                     <div className="flex items-center gap-3 mb-2">
//                       <Link
//                         href={`/questions/${question.slug}`}
//                         className="text-xl font-semibold text-white hover:text-purple-400 transition-colors"
//                       >
//                         {question.title}
//                       </Link>
//                       <span
//                         className={`px-3 py-1 rounded-lg text-xs font-medium border ${
//                           difficultyColors[
//                             question.difficulty as keyof typeof difficultyColors
//                           ]
//                         }`}
//                       >
//                         {question.difficulty}
//                       </span>
//                       <span
//                         className={`px-3 py-1 rounded-lg text-xs font-medium ${
//                           question.status === "PUBLISHED"
//                             ? "bg-green-500/20 text-green-400"
//                             : "bg-yellow-500/20 text-yellow-400"
//                         }`}
//                       >
//                         {question.status}
//                       </span>
//                     </div>

//                     <p className="text-gray-400 text-sm mb-3 line-clamp-2">
//                       {question.description.substring(0, 150)}...
//                     </p>

//                     <div className="flex flex-wrap gap-2 mb-3">
//                       {question.tags.slice(0, 5).map((tag: string, index: number) => (
//                         <span
//                           key={index}
//                           className="px-2 py-1 bg-purple-500/20 text-purple-400 rounded text-xs"
//                         >
//                           {tag}
//                         </span>
//                       ))}
//                     </div>

//                     <div className="flex items-center gap-6 text-sm text-gray-400">
//                       <div>
//                         <span className="font-medium text-white">
//                           {question.totalSubmissions}
//                         </span>{" "}
//                         submissions
//                       </div>
//                       <div>
//                         <span className="font-medium text-white">
//                           {question.acceptanceRate}%
//                         </span>{" "}
//                         acceptance
//                       </div>
//                       <div>
//                         <span className="font-medium text-white">
//                           {question._count?.testCases || 0}
//                         </span>{" "}
//                         test cases
//                       </div>
//                     </div>
//                   </div>

//                   <div className="flex items-center gap-2 ml-4">
//                     <button
//                       onClick={() => toggleStatus(question.id, question.status)}
//                       className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-all"
//                       title={
//                         question.status === "PUBLISHED"
//                           ? "Unpublish"
//                           : "Publish"
//                       }
//                     >
//                       {question.status === "PUBLISHED" ? (
//                         <Eye className="w-5 h-5" />
//                       ) : (
//                         <EyeOff className="w-5 h-5" />
//                       )}
//                     </button>
//                     <Link
//                       href={`/questions/${question.slug}/edit`}
//                       className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-all"
//                       title="Edit"
//                     >
//                       <Edit className="w-5 h-5" />
//                     </Link>
//                     <button
//                       onClick={() => handleDelete(question.id)}
//                       className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-all"
//                       title="Delete"
//                     >
//                       <Trash2 className="w-5 h-5" />
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}

//         {/* Deleted Questions History */}
//         {deletedQuestions.length > 0 && (
//           <div className="mt-12">
//             <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
//               <Archive className="w-6 h-6" /> Deleted Questions
//             </h2>
//             <div className="space-y-4">
//               {deletedQuestions.map((question) => (
//                 <div
//                   key={question.id}
//                   className="p-4 rounded-lg bg-red-500/10 border border-red-400/20 text-red-200 flex justify-between items-center"
//                 >
//                   <span>{question.title}</span>
//                   <span className="text-xs italic">Deleted</span>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}
//       </main>
//     </div>
//   );
// }
//del2





"use client";

import { useState, useEffect } from "react";
import { Code2, Plus, Edit, Trash2, Eye, EyeOff, RotateCw } from "lucide-react";
import Link from "next/link";
import { useUser } from "@/hooks/useUser";
import { useRouter } from "next/navigation";

export default function MyQuestionsPage() {
  const { user, isLoading: userLoading } = useUser();
  const router = useRouter();

  const [questions, setQuestions] = useState<any[]>([]);
  const [deletedQuestions, setDeletedQuestions] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch questions on load
  useEffect(() => {
    if (!userLoading && user) {
      if (user.role !== "TEACHER" && user.role !== "ADMIN") {
        router.push("/dashboard");
        return;
      }
      fetchQuestions();
    }
  }, [user, userLoading]);

  async function fetchQuestions() {
    setIsLoading(true);
    try {
      const res = await fetch("/api/questions/my-questions");
      const data = await res.json();

      setQuestions(data.filter((q: any) => !q.deleted));
      setDeletedQuestions(data.filter((q: any) => q.deleted));
    } catch (err) {
      console.error("Error fetching questions:", err);
    } finally {
      setIsLoading(false);
    }
  }

  // Delete (soft-delete) a question
  async function handleDelete(slug: string) {
    if (!confirm("Are you sure you want to delete this question?")) return;

    try {
      const res = await fetch(`/api/questions/${slug}`, { method: "DELETE" });
      if (res.ok) {
        const deleted = await res.json();
        setQuestions(questions.filter(q => q.slug !== slug));
        setDeletedQuestions(prev => [deleted, ...prev]);
      } else {
        alert("Failed to delete question");
      }
    } catch (err) {
      console.error("Error deleting question:", err);
      alert("Failed to delete question");
    }
  }

  // Restore a deleted question
  async function handleRestore(slug: string) {
    try {
      const res = await fetch(`/api/questions/${slug}`, { method: "PATCH" });
      if (res.ok) {
        const restored = await res.json();
        setDeletedQuestions(deletedQuestions.filter(q => q.slug !== slug));
        setQuestions(prev => [restored, ...prev]);
      } else {
        alert("Failed to restore question");
      }
    } catch (err) {
      console.error("Error restoring question:", err);
      alert("Failed to restore question");
    }
  }

  if (userLoading || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin mx-auto mb-4" />
          Loading your questions...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-6">
      <header className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-white">My Questions</h1>
        <Link
          href="/questions/create"
          className="px-4 py-2 bg-purple-600 hover:bg-purple-500 rounded flex items-center gap-2"
        >
          <Plus className="w-5 h-5" /> Create Question
        </Link>
      </header>

      {/* Active Questions */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold text-white mb-4">Active Questions</h2>
        {questions.length === 0 ? (
          <p className="text-gray-400">No questions yet.</p>
        ) : (
          <div className="space-y-4">
            {questions.map(q => (
              <div key={q.id} className="p-4 bg-white/5 rounded border border-white/10 flex justify-between items-start">
                <div>
                  <Link href={`/questions/${q.slug}`} className="text-white font-semibold text-lg hover:text-purple-400">
                    {q.title}
                  </Link>
                  <p className="text-gray-400 text-sm">{q.description.substring(0, 100)}...</p>
                </div>
                <div className="flex gap-2">
                  <Link href={`/questions/${q.slug}/edit`} className="text-gray-400 hover:text-white"><Edit /></Link>
                  <button onClick={() => handleDelete(q.slug)} className="text-red-400 hover:text-red-300"><Trash2 /></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Deleted Questions */}
      <section>
        <h2 className="text-xl font-semibold text-white mb-4">Deleted Questions</h2>
        {deletedQuestions.length === 0 ? (
          <p className="text-gray-400">No deleted questions.</p>
        ) : (
          <div className="space-y-4">
            {deletedQuestions.map(q => (
              <div key={q.id} className="p-4 bg-white/10 rounded border border-white/20 flex justify-between items-start">
                <div>
                  <span className="text-gray-300 font-semibold text-lg">{q.title}</span>
                  <p className="text-gray-500 text-sm">{q.description.substring(0, 100)}...</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleRestore(q.slug)} className="text-green-400 hover:text-green-300 flex items-center gap-1">
                    <RotateCw /> Restore
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
