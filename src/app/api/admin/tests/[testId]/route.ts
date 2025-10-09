import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET single test by id
export async function GET(req: NextRequest, { params }: { params: { testId: string } }) {
  try {
    const { testId } = params;

    const test = await prisma.test.findUnique({
      where: { id: testId },
      include: {
        questions: {
          include: {
            testCases: true,
          },
        },
        attempts: true, // ✅ use your schema's relation name
      },
    });

    if (!test) {
      return NextResponse.json({ error: "Test not found" }, { status: 404 });
    }

    const mappedTest = {
      id: test.id,
      title: test.title,
      description: test.description || "",
      duration: test.duration,
      isActive: test.isActive,
      questions: test.questions.map((q) => ({
        id: q.id,
        title: q.title,
        description: q.description,
        difficulty: q.difficulty,
        timeLimit: q.timeLimit,
        testCases: q.testCases.map((tc) => ({
          id: tc.id,
          input: tc.input,
          expectedOutput: tc.expectedOutput,
          isHidden: tc.isHidden,
        })),
      })),
      attempts: test.attempts || [],
    };

    return NextResponse.json(mappedTest);
  } catch (err) {
    console.error("GET /test/[testId] error:", err);
    return NextResponse.json({ error: "Failed to fetch test" }, { status: 500 });
  }
}

// DELETE single test
export async function DELETE(req: NextRequest, { params }: { params: { testId: string } }) {
  try {
    const { testId } = params;

    await prisma.test.delete({ where: { id: testId } });

    return NextResponse.json({ message: "Test deleted successfully" });
  } catch (err) {
    console.error("DELETE /test/[testId] error:", err);
    return NextResponse.json({ error: "Failed to delete test" }, { status: 500 });
  }
}

// PATCH edit test
export async function PATCH(req: NextRequest, { params }: { params: { testId: string } }) {
  try {
    const { testId } = params;
    const { title, description, duration, isActive } = await req.json();

    const updatedTest = await prisma.test.update({
      where: { id: testId },
      data: { title, description, duration, isActive },
      include: {
        questions: {
          include: { testCases: true },
        },
        attempts: true, // ✅ match your schema
      },
    });

    return NextResponse.json(updatedTest);
  } catch (err) {
    console.error("PATCH /test/[testId] error:", err);
    return NextResponse.json({ error: "Failed to update test" }, { status: 500 });
  }
}
