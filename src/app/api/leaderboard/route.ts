import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    // Get all users with their solved count
    const users = await prisma.user.findMany({
      where: {
        role: "STUDENT",
      },
      select: {
        id: true,
        name: true,
        email: true,
        image: true,
        _count: {
          select: {
            submissions: {
              where: {
                status: "ACCEPTED",
              },
            },
          },
        },
      },
    });

    // Calculate unique problems solved for each user
    const leaderboard = await Promise.all(
      users.map(async (user) => {
        const uniqueSolved = await prisma.submission.groupBy({
          by: ["questionId"],
          where: {
            userId: user.id,
            status: "ACCEPTED",
          },
        });

        const totalSubmissions = await prisma.submission.count({
          where: { userId: user.id },
        });

        const acceptedSubmissions = user._count.submissions;

        const accuracy =
          totalSubmissions > 0
            ? Math.round((acceptedSubmissions / totalSubmissions) * 100)
            : 0;

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          image: user.image,
          problemsSolved: uniqueSolved.length,
          totalSubmissions,
          accuracy,
        };
      })
    );

    // Sort by problems solved (descending)
    const sortedLeaderboard = leaderboard
      .sort((a, b) => b.problemsSolved - a.problemsSolved)
      .map((user, index) => ({
        ...user,
        rank: index + 1,
      }));

    return NextResponse.json(sortedLeaderboard);
  } catch (error) {
    console.error("Error fetching leaderboard:", error);
    return NextResponse.json(
      { error: "Failed to fetch leaderboard" },
      { status: 500 }
    );
  }
}