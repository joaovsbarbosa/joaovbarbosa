import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { guestName } = body as { guestName?: string };

  if (!guestName?.trim()) {
    return NextResponse.json({ error: "Digite seu nome" }, { status: 400 });
  }

  await prisma.attendanceConfirmation.create({
    data: { guestName: guestName.trim() },
  });

  return NextResponse.json({ ok: true });
}
