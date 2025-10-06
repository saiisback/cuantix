import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export async function GET() {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Get user role
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { role: true },
    });

    if (user?.role !== "TEACHER" && user?.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Forbidden - Only teachers and admins can access this" },
        { status: 403 }
      );
    }

    // Get all questions created by this user
    const questions = await prisma.question.findMany({
      where: {
        createdById: session.user.id,
      },
      include: {
        _count: {
          select: {
            submissions: true,
            testCases: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    // Calculate stats for each question
    const questionsWithStats = await Promise.all(
      questions.map(async (question) => {
        const acceptedCount = await prisma.submission.count({
          where: {
            questionId: question.id,
            status: "ACCEPTED",
          },
        });

        const totalSubmissions = question._count.submissions;
        const acceptanceRate =
          totalSubmissions > 0
            ? Math.round((acceptedCount / totalSubmissions) * 100)
            : 0;

        return {
          ...question,
          acceptanceRate,
          totalSubmissions,
        };
      })
    );

    return NextResponse.json(questionsWithStats);
  } catch (error) {
    console.error("Error fetching my questions:", error);
    return NextResponse.json(
      { error: "Failed to fetch questions" },
      { status: 500 }
    );
  }
}

//del undo