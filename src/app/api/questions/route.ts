// create question button working on http://localhost:3000/questions/create
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

// GET all questions with filters
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const difficulty = searchParams.get("difficulty");
    const status = searchParams.get("status");
    const search = searchParams.get("search");
    const tag = searchParams.get("tag");

    const where: any = {
      status: "PUBLISHED", // Only show published questions to students
    };

    if (difficulty) {
      where.difficulty = difficulty;
    }

    if (search) {
      where.OR = [
        { title: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
      ];
    }

    if (tag) {
      where.tags = { has: tag };
    }

    const questions = await prisma.question.findMany({
      where,
      include: {
        createdBy: {
          select: {
            id: true,
            name: true,
          },
        },
        _count: {
          select: {
            submissions: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    // Calculate acceptance rate for each question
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
    console.error("Error fetching questions:", error);
    return NextResponse.json(
      { error: "Failed to fetch questions" },
      { status: 500 }
    );
  }
}

// POST - Create new question (Teachers only)
export async function POST(req: Request) {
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
      return NextResponse.json({ error: "Forbidden - Only teachers and admins can create questions" }, { status: 403 });
    }

    const body = await req.json();
    const { title, description, difficulty, tags, timeLimit, memoryLimit, testCases } = body;

    // Validation
    if (!title || !description || !difficulty) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    if (!testCases || testCases.length === 0) {
      return NextResponse.json({ error: "At least one test case is required" }, { status: 400 });
    }

    // Create slug from title
    const baseSlug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    // Check if slug exists and make it unique
    let slug = baseSlug;
    let counter = 1;
    while (await prisma.question.findUnique({ where: { slug } })) {
      slug = `${baseSlug}-${counter}`;
      counter++;
    }

    const question = await prisma.question.create({
      data: {
        title,
        slug,
        description,
        difficulty,
        tags: tags || [],
        timeLimit: timeLimit || 2000,
        memoryLimit: memoryLimit || 256,
        status: "PUBLISHED", // Automatically publish
        createdById: session.user.id,
        testCases: {
          create: testCases.map((tc: any) => ({
            input: tc.input,
            output: tc.output,
            isHidden: tc.isHidden || false,
          })),
        },
      },
      include: {
        testCases: true,
      },
    });

    return NextResponse.json(question);
  } catch (error) {
    console.error("Error creating question:", error);
    return NextResponse.json(
      { error: "Failed to create question" },
      { status: 500 }
    );
  }
}