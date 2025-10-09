import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// PATCH update a question
export async function PATCH(req: NextRequest, { params }: { params: { questionId: string } }) {
  try {
    const { title, description, difficulty, timeLimit, testCases } = await req.json();

    const updatedQuestion = await prisma.question.update({
      where: { id: params.questionId },
      data: {
        title,
        description,
        difficulty,
        timeLimit,
        testCases: {
          deleteMany: {}, // remove old testCases
          create: testCases.map((tc: any) => ({
            input: tc.input,
            expectedOutput: tc.output,
            isHidden: tc.isHidden,
          })),
        },
      },
      include: { testCases: true },
    });

    return NextResponse.json(updatedQuestion);
  } catch (err) {
    console.error("PATCH /question error:", err);
    return NextResponse.json({ error: "Failed to update question" }, { status: 500 });
  }
}

// DELETE a question
export async function DELETE(req: NextRequest, { params }: { params: { questionId: string } }) {
  try {
    await prisma.question.delete({ where: { id: params.questionId } });
    return NextResponse.json({ message: "Question deleted successfully" });
  } catch (err) {
    console.error("DELETE /question error:", err);
    return NextResponse.json({ error: "Failed to delete question" }, { status: 500 });
  }
}
