import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";

const dbUrl = process.env.DATABASE_URL ?? "file:./dev.db";
console.log(`Resetando lista de convidados contra: ${dbUrl}`);

const adapter = new PrismaLibSql({
  url: dbUrl,
  authToken: process.env.DATABASE_AUTH_TOKEN,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  const attendance = await prisma.attendanceConfirmation.deleteMany();
  const moneyGifts = await prisma.moneyGift.deleteMany();
  console.log(
    `Removidos: ${attendance.count} confirmações de presença, ${moneyGifts.count} contribuições em dinheiro.`,
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
