// // import { NextResponse } from "next/server";
// // import { prisma } from "@/lib/prisma";

// // export async function GET(
// //   req: Request,
// //   { params }: { params: { slug: string } }
// // ) {
// //   try {
// //     const question = await prisma.question.findUnique({
// //       where: { slug: params.slug },
// //       include: {
// //         createdBy: {
// //           select: {
// //             id: true,
// //             name: true,
// //           },
// //         },
// //         testCases: {
// //           where: {
// //             isHidden: false, // Only show visible test cases
// //           },
// //         },
// //         _count: {
// //           select: {
// //             submissions: true,
// //           },
// //         },
// //       },
// //     });

// //     if (!question) {
// //       return NextResponse.json(
// //         { error: "Question not found" },
// //         { status: 404 }
// //       );
// //     }

// //     // Calculate acceptance rate
// //     const acceptedCount = await prisma.submission.count({
// //       where: {
// //         questionId: question.id,
// //         status: "ACCEPTED",
// //       },
// //     });

// //     const totalSubmissions = question._count.submissions;
// //     const acceptanceRate =
// //       totalSubmissions > 0
// //         ? Math.round((acceptedCount / totalSubmissions) * 100)
// //         : 0;

// //     return NextResponse.json({
// //       ...question,
// //       acceptanceRate,
// //       totalSubmissions,
// //     });
// //   } catch (error) {
// //     console.error("Error fetching question:", error);
// //     return NextResponse.json(
// //       { error: "Failed to fetch question" },
// //       { status: 500 }
// //     );
// //   }
// // }

// import { NextResponse } from "next/server";
// import { prisma } from "@/lib/prisma";
// import { auth } from "@/lib/auth";
// import { headers } from "next/headers";

// // GET single question
// export async function GET(
//   req: Request,
//   { params }: { params: { slug: string } }
// ) {
//   try {
//     const question = await prisma.question.findUnique({
//       where: { slug: params.slug },
//       include: {
//         createdBy: {
//           select: {
//             id: true,
//             name: true,
//           },
//         },
//         testCases: {
//           where: {
//             isHidden: false, // Only show visible test cases
//           },
//         },
//         _count: {
//           select: {
//             submissions: true,
//           },
//         },
//       },
//     });

//     if (!question) {
//       return NextResponse.json(
//         { error: "Question not found" },
//         { status: 404 }
//       );
//     }

//     // Calculate acceptance rate
//     const acceptedCount = await prisma.submission.count({
//       where: {
//         questionId: question.id,
//         status: "ACCEPTED",
//       },
//     });

//     const totalSubmissions = question._count.submissions;
//     const acceptanceRate =
//       totalSubmissions > 0
//         ? Math.round((acceptedCount / totalSubmissions) * 100)
//         : 0;

//     return NextResponse.json({
//       ...question,
//       acceptanceRate,
//       totalSubmissions,
//     });
//   } catch (error) {
//     console.error("Error fetching question:", error);
//     return NextResponse.json(
//       { error: "Failed to fetch question" },
//       { status: 500 }
//     );
//   }
// }

// // DELETE question - ADD THIS
// export async function DELETE(
//   req: Request,
//   { params }: { params: { slug: string } }
// ) {
//   try {
//     const session = await auth.api.getSession({
//       headers: await headers(),
//     });

//     if (!session) {
//       return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
//     }

//     // Find question by slug
//     const question = await prisma.question.findUnique({
//       where: { slug: params.slug },
//     });

//     if (!question) {
//       return NextResponse.json(
//         { error: "Question not found" },
//         { status: 404 }
//       );
//     }

//     if (question.createdById !== session.user.id) {
//       return NextResponse.json(
//         { error: "Forbidden - You can only delete your own questions" },
//         { status: 403 }
//       );
//     }

//     // Delete question (cascades will delete test cases and submissions)
//     await prisma.question.delete({
//       where: { slug: params.slug },
//     });

//     return NextResponse.json({ success: true });
//   } catch (error) {
//     console.error("Error deleting question:", error);
//     return NextResponse.json(
//       { error: "Failed to delete question" },
//       { status: 500 }
//     );
//   }
// }

// //del undo


//del2

import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

/**
 * DELETE /api/questions/[slug]
 * Soft-delete a question by setting `deleted: true`
 */
export async function DELETE(
  req: NextRequest,
  { params }: { params: { slug: string } }
) {
  const slug = params.slug;

  try {
    // Find the question by slug
    const question = await prisma.question.findUnique({
      where: { slug },
    });

    if (!question) {
      return NextResponse.json(
        { error: "Question not found" },
        { status: 404 }
      );
    }

    // Soft delete
    const deletedQuestion = await prisma.question.update({
      where: { slug },
      data: { deleted: true },
    });

    return NextResponse.json(deletedQuestion);
  } catch (error) {
    console.error("DELETE question error:", error);
    return NextResponse.json(
      { error: "Failed to delete question" },
      { status: 500 }
    );
  }
}

/**
 * PATCH /api/questions/[slug]
 * Restore a previously deleted question by setting `deleted: false`
 */
export async function PATCH(
  req: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const restoredQuestion = await prisma.question.update({
      where: { slug: params.slug },
      data: { deleted: false },
    });

    return NextResponse.json(restoredQuestion);
  } catch (error) {
    console.error("PATCH question error:", error);
    return NextResponse.json(
      { error: "Failed to restore question" },
      { status: 500 }
    );
  }
}



