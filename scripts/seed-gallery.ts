import "dotenv/config";
import { prisma } from "../lib/db";

const items = [
  { title: "Mixed Berry Tart", category: "PATISSERIE", imageUrl: "/images/patisserie/mixed-berry-tart.jpg", description: "Strawberries, blueberries, raspberries and blackberries." },
  { title: "Galette des Rois", category: "PATISSERIE", imageUrl: "/images/patisserie/galette-des-rois.jpg", description: "A traditional French king cake." },
  { title: "Mille-Feuille aux Fruits Rouges", category: "PATISSERIE", imageUrl: "/images/patisserie/mille-feuille-berries.jpg", description: null },
  { title: "The Golf Ball", category: "TROMPE_LOEIL", imageUrl: "/images/trompe-loeil/golf-ball-cake-green.jpg", description: "A trompe-l'œil cake, staged on the green." },
  { title: "Le Citron", category: "TROMPE_LOEIL", imageUrl: "/images/trompe-loeil/lemon-pastry-hand.jpg", description: "An illusion for the eyes." },
  { title: "Coffee Cup Mochaccino", category: "TROMPE_LOEIL", imageUrl: "/images/trompe-loeil/coffee-cup-pastry-hand.jpg", description: null },
  { title: "The Coconut", category: "TROMPE_LOEIL", imageUrl: "/images/trompe-loeil/coconut-sliced-open.jpg", description: "Not everything is what it seems." },
  { title: "Mango, Perfected", category: "TROMPE_LOEIL", imageUrl: "/images/trompe-loeil/mango-flyer.jpg", description: null },
  { title: "Holiday Log Cake", category: "EVENT", imageUrl: "/images/events/holiday-log-cake.jpg", description: "A glazed chocolate and berry bûche." },
  { title: "Fourth of July", category: "EVENT", imageUrl: "/images/events/july4-red-velvet-flyer.jpg", description: "Layered red velvet, for the occasion." },
  { title: "Croque Monsieur", category: "SAVORY", imageUrl: "/images/savory/croque-monsieur-tray.jpg", description: "Freshly baked, straight from the oven." },
  { title: "Smoked Salmon Mille-Feuille", category: "SAVORY", imageUrl: "/images/patisserie/smoked-salmon-millefeuille.jpg", description: null },
] as const;

async function main() {
  const existing = await prisma.galleryItem.count();
  if (existing > 0) {
    console.log(`Gallery already has ${existing} item(s) — skipping seed.`);
    return;
  }
  for (const [i, item] of items.entries()) {
    await prisma.galleryItem.create({
      data: { ...item, sortOrder: i },
    });
  }
  console.log(`Seeded ${items.length} gallery items.`);
}

main().finally(() => prisma.$disconnect());
