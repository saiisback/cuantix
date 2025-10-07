import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// Create or get student (for demo purposes)
export async function POST(request: Request) {
  try {
    const { name, email } = await request.json();

    let student = await prisma.student.findUnique({
      where: { email },
    });

    if (!student) {
      student = await prisma.student.create({
        data: {
          name,
          email,
        },
      });
    }

    return NextResponse.json(student);
  } catch (error) {
    console.error('Error creating/finding student:', error);
    return NextResponse.json(
      { error: 'Failed to create/find student' },
      { status: 500 }
    );
  }
}
