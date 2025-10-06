import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  req: Request,
  { params }: { params: { userId: string } }
) {
  try {
    const user = await prisma.user.findUnique({
      where: { id: params.userId },
      select: {
        id: true,
        name: true,
        email: true,
        image: true,
        bio: true,
        role: true,
        createdAt: true,
      },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Get submissions stats
    const totalSubmissions = await prisma.submission.count({
      where: { userId: params.userId },
    });

    const acceptedSubmissions = await prisma.submission.count({
      where: { userId: params.userId, status: "ACCEPTED" },
    });

    // Get unique solved problems
    const uniqueSolved = await prisma.submission.groupBy({
      by: ["questionId"],
      where: {
        userId: params.userId,
        status: "ACCEPTED",
      },
    });

    // Get difficulty breakdown
    const solvedQuestions = await prisma.question.findMany({
      where: {
        id: {
          in: uniqueSolved.map((s) => s.questionId),
        },
      },
      select: {
        difficulty: true,
      },
    });

    const difficultyBreakdown = {
      easy: solvedQuestions.filter((q) => q.difficulty === "EASY").length,
      medium: solvedQuestions.filter((q) => q.difficulty === "MEDIUM").length,
      hard: solvedQuestions.filter((q) => q.difficulty === "HARD").length,
    };

    // Get recent submissions
    const recentSubmissions = await prisma.submission.findMany({
      where: { userId: params.userId },
      include: {
        question: {
          select: {
            title: true,
            difficulty: true,
            slug: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
      take: 10,
    });

    const accuracy =
      totalSubmissions > 0
        ? Math.round((acceptedSubmissions / totalSubmissions) * 100)
        : 0;

    return NextResponse.json({
      user,
      stats: {
        totalSolved: uniqueSolved.length,
        totalSubmissions,
        acceptedSubmissions,
        accuracy,
        difficultyBreakdown,
      },
      recentSubmissions,
    });
  } catch (error) {
    console.error("Error fetching profile:", error);
    return NextResponse.json(
      { error: "Failed to fetch profile" },
      { status: 500 }
    );
  }
}
