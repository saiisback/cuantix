// /src/app/api/admin/test-sessions/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const sessions = await prisma.testSession.findMany({
      where: { isActive: true },
    });
    return NextResponse.json({ activeSessions: sessions.length });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to fetch sessions" }, { status: 500 });
  }
}
