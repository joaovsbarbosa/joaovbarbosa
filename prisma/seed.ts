import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";

const dbUrl = process.env.DATABASE_URL ?? "file:./dev.db";
console.log(`Rodando seed contra: ${dbUrl}`);

const adapter = new PrismaLibSql({
  url: dbUrl,
  authToken: process.env.DATABASE_AUTH_TOKEN,
});

const prisma = new PrismaClient({ adapter });

// Nomes ficam genéricos de propósito (o presente é surpresa) — os detalhes
// de marca/modelo só aparecem quando o convidado abre o item.
const items = [
  {
    name: "Kit de panelas",
    description: "Tramontina Turim, 7 peças, antiaderente",
    referenceUrl:
      "https://www.mercadolivre.com.br/jogo-de-panelas-tramontina-turim-7-pecas-em-aluminio-com-revestimento-antiaderente-vermelho/p/MLB32486155",
  },
  {
    name: "Kit de assadeiras antiaderentes",
    description: "Tramontina, 3 peças",
    referenceUrl:
      "https://www.casasbahia.com.br/conjunto-de-assadeiras-antiaderentes-3-pecas-brasil-tramontina-20099020/p/5414653",
  },
  {
    name: "Kit de assadeiras de vidro",
    description: null,
    referenceUrl: null,
  },
  {
    name: "Faqueiro",
    description: "Tramontina Polywood, 24 peças",
    referenceUrl:
      "https://www.mercadolivre.com.br/faqueiro-tramontina-polywood-vermelho-24-pecas/p/MLB32486303",
  },
  {
    name: "Kit de facas",
    description: "Tramontina Plenus, 6 peças, com suporte",
    referenceUrl:
      "https://www.mercadolivre.com.br/jogo-de-facas-tramontina-plenus-6-pecas-com-suporte/up/MLBU4254761807",
  },
  {
    name: "Kit de pratos de vidro",
    description: "Duralex Diamante, 6 peças",
    referenceUrl:
      "https://www.mercadolivre.com.br/jogo-c-6-pratos-fundo-duralex-diamante-transparente-nadir/p/MLB22636733",
  },
];

async function main() {
  await prisma.giftItem.deleteMany();
  for (const item of items) {
    await prisma.giftItem.create({ data: item });
  }
  console.log(`Seed concluído: ${items.length} itens criados.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
