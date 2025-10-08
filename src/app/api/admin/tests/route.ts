import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET all tests
export async function GET() {
  try {
    const tests = await prisma.test.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(tests);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to fetch tests" }, { status: 500 });
  }
}

// POST create test
export async function POST(req: Request) {
  try {
    const { title, duration, description } = await req.json();
    const test = await prisma.test.create({
      data: { title, duration, description },
    });
    return NextResponse.json(test, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to create test" }, { status: 500 });
  }
}
