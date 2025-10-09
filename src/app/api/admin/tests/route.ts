import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET all tests
export async function GET() {
  try {
    const tests = await prisma.test.findMany({
      orderBy: { createdAt: "desc" },
      include: { questions: true },
    });

    const result = tests.map((t) => ({
      id: t.id,
      title: t.title,
      duration: t.duration,
      questionsCount: t.questions.length,
      createdAt: t.createdAt,
    }));

    return NextResponse.json(result);
  } catch (err) {
    console.error("GET /api/admin/tests error:", err);
    return NextResponse.json({ error: "Failed to fetch tests" }, { status: 500 });
  }
}

// POST create a new test
export async function POST(req: NextRequest) {
  try {
    const { title, description, duration, questions } = await req.json();

    const test = await prisma.test.create({
      data: {
        title,
        description,
        duration,
        questions: {
          create: questions.map((q: any, idx: number) => ({
            title: q.title,
            description: q.description,
            difficulty: q.difficulty,
            timeLimit: q.timeLimit,
            memoryLimit: q.memoryLimit,
            order: idx + 1, // required field
            testCases: {
              create: q.testCases.map((tc: any) => ({
                input: tc.input,
                expectedOutput: tc.output,
                isHidden: tc.isHidden,
              })),
            },
          })),
        },
      },
      include: { questions: { include: { testCases: true } } },
    });

    return NextResponse.json(test, { status: 201 });
  } catch (err) {
    console.error("POST /api/admin/tests error:", err);
    return NextResponse.json({ error: "Failed to create test" }, { status: 500 });
  }
}
