//you can update a question’s status (for example: DRAFT → PUBLISHED or vice versa).

// import { NextResponse } from "next/server";
// import { prisma } from "@/lib/prisma";
// import { auth } from "@/lib/auth";
// import { headers } from "next/headers";

// export async function PATCH(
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

//     const { status } = await req.json();

//     if (!["DRAFT", "PUBLISHED", "ARCHIVED"].includes(status)) {
//       return NextResponse.json({ error: "Invalid status" }, { status: 400 });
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
//         { error: "Forbidden - You can only edit your own questions" },
//         { status: 403 }
//       );
//     }

//     // Update status
//     const updatedQuestion = await prisma.question.update({
//       where: { slug: params.slug },
//       data: { status },
//     });

//     return NextResponse.json(updatedQuestion);
//   } catch (error) {
//     console.error("Error updating question status:", error);
//     return NextResponse.json(
//       { error: "Failed to update status" },
//       { status: 500 }
//     );
//   }
// }

// //del 


