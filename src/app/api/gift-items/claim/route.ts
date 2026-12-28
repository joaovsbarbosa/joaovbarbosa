import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { giftItemId, guestName } = body as {
    giftItemId?: string;
    guestName?: string;
  };

  if (!giftItemId || !guestName?.trim()) {
    return NextResponse.json({ error: "Dados incompletos" }, { status: 400 });
  }

  const result = await prisma.giftItem.updateMany({
    where: { id: giftItemId, status: "DISPONIVEL" },
    data: { status: "RESERVADO" },
  });

  if (result.count === 0) {
    return NextResponse.json(
      { error: "Este item já foi escolhido por outra pessoa" },
      { status: 409 },
    );
  }

  // Guardado à parte, sem nenhuma referência ao item: confirma que a pessoa
  // vem na festa, mas não revela pro anfitrião qual presente ela escolheu.
  await prisma.attendanceConfirmation.create({
    data: { guestName: guestName.trim() },
  });

  return NextResponse.json({ ok: true });
}
