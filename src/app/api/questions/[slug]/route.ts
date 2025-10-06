import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  req: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const question = await prisma.question.findUnique({
      where: { slug: params.slug },
      include: {
        createdBy: {
          select: {
            id: true,
            name: true,
          },
        },
        testCases: {
          where: {
            isHidden: false, // Only show visible test cases
          },
        },
        _count: {
          select: {
            submissions: true,
          },
        },
      },
    });

    if (!question) {
      return NextResponse.json(
        { error: "Question not found" },
        { status: 404 }
      );
    }

    // Calculate acceptance rate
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

    return NextResponse.json({
      ...question,
      acceptanceRate,
      totalSubmissions,
    });
  } catch (error) {
    console.error("Error fetching question:", error);
    return NextResponse.json(
      { error: "Failed to fetch question" },
      { status: 500 }
    );
  }
}