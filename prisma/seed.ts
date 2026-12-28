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
    description: "Tramontina Starflon Max, 3 peças",
    referenceUrl:
      "https://www.mercadolivre.com.br/jogo-assadeiras-tramontina-antiaderente-starflon-max-3-pecas/up/MLBU3755348128",
  },
  {
    name: "Kit de assadeiras de vidro",
    description: null,
    referenceUrl: null,
  },
  {
    name: "Jogo de garfo e faca",
    description: "Tramontina Polywood, 18 peças",
    referenceUrl:
      "https://www.mercadolivre.com.br/faqueiro-polywood-vermelho-18-pecas-tramontina/up/MLBU6094208330",
  },
  {
    name: "Kit de facas",
    description: "Tramontina Plenus, 6 peças, com suporte",
    referenceUrl:
      "https://www.mercadolivre.com.br/tramontina-jogo-de-facas-plenus-com-6-pecas-em-aco-inox-e-suporte-de-madeira/p/MLB27490685",
  },
  {
    name: "Kit de pratos de vidro",
    description: "Duralex Diamante, 6 peças",
    referenceUrl:
      "https://www.mercadolivre.com.br/jogo-c-6-pratos-fundo-duralex-diamante-transparente-nadir/p/MLB22636733",
  },
  {
    name: "Kit de pratos fundos",
    description: "Donna Lola Oxford, cerâmica, 22cm, 6 peças",
    referenceUrl:
      "https://www.mercadolivre.com.br/kit-6-pratos-fundos-donna-lola-oxford-ceramica-22cm/p/MLB36766312",
  },
  {
    name: "Varal de chão",
    description: "Aço com abas, Mor",
    referenceUrl:
      "https://www.mercadolivre.com.br/varal-de-chao-para-roupas-aco-com-abas-slim-preto-mor/p/MLB46401416",
  },
  {
    name: "Mixer 3 em 1",
    description: "Electrolux TruFlow, 400W",
    referenceUrl:
      "https://www.mercadolivre.com.br/mixer-3-em-1-electrolux-com-tecnologia-truflow-eib10-400w-cor-preto/p/MLB18425326",
  },
  {
    name: "Toalha de mesa retangular",
    description: "Jacquard Arabesco",
    referenceUrl:
      "https://finezzadecor.com/products/toalha-de-mesa-jacquard-arabesco-retangular",
  },
  {
    name: "Toalha de mesa quadrada",
    description: "Azevinho, 4 lugares, cinza",
    referenceUrl:
      "https://www.mercadolivre.com.br/toalha-de-mesa-quadrada-4-lugares-azevinho-cinza-u/p/MLB61714885",
  },
  {
    name: "Jogo de lençol queen",
    description: "Buddemeyer Cotton Essential, branco",
    referenceUrl:
      "https://www.mercadolivre.com.br/jogo-de-cama-queen-buddemeyer-cotton-essential-cor-branco/p/MLB47170095",
  },
  {
    name: "Jogo de lençol king",
    description: "Verona Percal, 300 fios, bordado, cinza",
    referenceUrl:
      "https://www.mercadolivre.com.br/jogo-de-lencol-cama-king-4-pecas-300-fios-bordado-verona-percal-cinza/p/MLB67154974",
  },
  {
    name: "Jogo de toalhas",
    description: "100% algodão egípcio, 4 peças",
    referenceUrl:
      "https://www.mercadolivre.com.br/jogo-toalha-banhao-100-algodao-egipcio-4-pcs-alta-gramatura-marfim-capuccino/p/MLB74690294",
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
