import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const totalTests = await prisma.test.count();
    const totalUsers = await prisma.user.count();
    const activeSessions = await prisma.testSession.count({ where: { isActive: true } });

    return NextResponse.json({ totalTests, totalUsers, activeSessions });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 });
  }
}
