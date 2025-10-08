import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request, { params }: { params: { testId: string } }) {
  try {
    const { testId } = params;
    const { title, description, difficulty, timeLimit, order } = await req.json();
    const question = await prisma.question.create({
      data: { testId, title, description, difficulty, timeLimit, order },
    });
    return NextResponse.json(question);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to add question" }, { status: 500 });
  }
}
