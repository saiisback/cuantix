import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Start a new test session
export async function POST(request: Request) {
  try {
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { testId } = await request.json();

    // Check if user already has an active session for this test
    const existingSession = await prisma.testSession.findFirst({
      where: {
        userId: session.user.id,
        testId,
        isActive: true,
        isTerminated: false,
      },
    });

    if (existingSession) {
      return NextResponse.json(existingSession);
    }

    // Get test details to calculate expiration
    const test = await prisma.test.findUnique({
      where: { id: testId },
    });

    if (!test) {
      return NextResponse.json({ error: 'Test not found' }, { status: 404 });
    }

    // Create new test session
    const testSession = await prisma.testSession.create({
      data: {
        userId: session.user.id,
        testId,
        expiresAt: new Date(Date.now() + test.duration * 60 * 1000),
        timeRemaining: test.duration * 60, // Convert minutes to seconds
      },
    });

    return NextResponse.json(testSession);
  } catch (error) {
    console.error('Error creating test session:', error);
    return NextResponse.json(
      { error: 'Failed to create test session' },
      { status: 500 }
    );
  }
}

// Get active test session
export async function GET(request: Request) {
  try {
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const testId = searchParams.get('testId');

    if (!testId) {
      return NextResponse.json({ error: 'Test ID required' }, { status: 400 });
    }

    const testSession = await prisma.testSession.findFirst({
      where: {
        userId: session.user.id,
        testId,
        isActive: true,
        isTerminated: false,
      },
      include: {
        test: true,
      },
    });

    if (!testSession) {
      return NextResponse.json({ error: 'No active test session' }, { status: 404 });
    }

    // Check if session has expired
    if (new Date() > testSession.expiresAt) {
      await prisma.testSession.update({
        where: { id: testSession.id },
        data: {
          isActive: false,
          isTerminated: true,
          terminatedAt: new Date(),
          terminationReason: 'TIME_EXPIRED',
        },
      });
      return NextResponse.json({ error: 'Test session expired' }, { status: 410 });
    }

    return NextResponse.json(testSession);
  } catch (error) {
    console.error('Error fetching test session:', error);
    return NextResponse.json(
      { error: 'Failed to fetch test session' },
      { status: 500 }
    );
  }
}
