import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const seedSamples = [
  {
    name: "Midnight Bounce 01",
    bpm: 142,
    musicalKey: "F#m",
    genre: "Trap",
    mood: "Dark",
    notes: "Hard-hitting 808 with airy bell melody.",
  },
  {
    name: "Sunset Soul Loop",
    bpm: 98,
    musicalKey: "Dm",
    genre: "R&B",
    mood: "Warm",
    notes: "Rhodes chords and subtle vinyl texture.",
  },
  {
    name: "Neon Drill Stab",
    bpm: 145,
    musicalKey: "Gm",
    genre: "Drill",
    mood: "Aggressive",
    notes: "Short brass stab with glide bass support.",
  },
];

async function main() {
  await prisma.sample.createMany({
    data: seedSamples,
    skipDuplicates: true,
  });

  console.log("Seeded sample records.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
