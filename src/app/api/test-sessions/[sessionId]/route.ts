import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

// Update test session (violations, time remaining, etc.)
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ sessionId: string }> }
) {
  try {
    const { sessionId } = await params;
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { violations, timeRemaining, currentQuestionIndex, terminate } = await request.json();

    const testSession = await prisma.testSession.findUnique({
      where: { id: sessionId },
    });

    if (!testSession || testSession.userId !== session.user.id) {
      return NextResponse.json({ error: 'Test session not found' }, { status: 404 });
    }

    if (testSession.isTerminated) {
      return NextResponse.json({ error: 'Test session already terminated' }, { status: 400 });
    }

    // Check if we should terminate the session
    const shouldTerminate = terminate || (violations && violations.length >= 10);

    const updatedSession = await prisma.testSession.update({
      where: { id: sessionId },
      data: {
        ...(violations && {
          violations: violations,
          violationCount: violations.length,
        }),
        ...(timeRemaining !== undefined && { timeRemaining }),
        ...(currentQuestionIndex !== undefined && { currentQuestionIndex }),
        ...(shouldTerminate && {
          isActive: false,
          isTerminated: true,
          terminatedAt: new Date(),
          terminationReason: violations && violations.length >= 10 
            ? 'EXCESSIVE_VIOLATIONS' 
            : 'MANUAL_TERMINATION',
        }),
      },
    });

    // If terminated, also update the test attempt
    if (shouldTerminate) {
      await prisma.testAttempt.updateMany({
        where: {
          userId: session.user.id,
          testId: testSession.testId,
          status: 'IN_PROGRESS',
        },
        data: {
          status: 'TERMINATED',
          completedAt: new Date(),
        },
      });
    }

    return NextResponse.json(updatedSession);
  } catch (error) {
    console.error('Error updating test session:', error);
    return NextResponse.json(
      { error: 'Failed to update test session' },
      { status: 500 }
    );
  }
}

// Terminate test session
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ sessionId: string }> }
) {
  try {
    const { sessionId } = await params;
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const testSession = await prisma.testSession.findUnique({
      where: { id: sessionId },
    });

    if (!testSession || testSession.userId !== session.user.id) {
      return NextResponse.json({ error: 'Test session not found' }, { status: 404 });
    }

    const updatedSession = await prisma.testSession.update({
      where: { id: sessionId },
      data: {
        isActive: false,
        isTerminated: true,
        terminatedAt: new Date(),
        terminationReason: 'USER_TERMINATED',
      },
    });

    // Update test attempt
    await prisma.testAttempt.updateMany({
      where: {
        userId: session.user.id,
        testId: testSession.testId,
        status: 'IN_PROGRESS',
      },
      data: {
        status: 'TERMINATED',
        completedAt: new Date(),
      },
    });

    return NextResponse.json(updatedSession);
  } catch (error) {
    console.error('Error terminating test session:', error);
    return NextResponse.json(
      { error: 'Failed to terminate test session' },
      { status: 500 }
    );
  }
}
