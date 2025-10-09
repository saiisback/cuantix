import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest, { params }: { params: { testId: string } }) {
  try {
    const { testId } = params;

    const test = await prisma.test.findUnique({
      where: { id: testId },
      include: {
        questions: {
          include: { testCases: true },
        },
      },
    });

    if (!test) return NextResponse.json({ error: "Test not found" }, { status: 404 });

    return NextResponse.json(test);
  } catch (err) {
    console.error("GET /api/admin/tests/[testId] error:", err);
    return NextResponse.json({ error: "Failed to fetch test" }, { status: 500 });
  }
}
