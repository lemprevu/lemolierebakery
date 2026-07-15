import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import SectionLabel from "@/components/site/SectionLabel";
import PhraseFrench from "@/components/site/PhraseFrench";
import CreationsGallery from "@/components/site/CreationsGallery";

export const metadata: Metadata = {
  title: "Nos Créations",
  description:
    "A gallery of Le Molière's pâtisserie, trompe-l'œil illusions, custom cakes and savory creations.",
};

export default async function CreationsPage() {
  const items = await prisma.galleryItem.findMany({
    where: { visible: true },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });

  return (
    <div className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-2xl text-center">
        <SectionLabel>Nos Créations</SectionLabel>
        <h1 className="mt-4 font-serif text-4xl leading-[1.1] sm:text-5xl">
          Made by hand. Remembered by heart.
        </h1>
        <PhraseFrench className="mt-6 justify-center">
          Certaines créations disparaissent en quelques bouchées. Heureusement,
          les souvenirs restent.
        </PhraseFrench>
      </div>

      <div className="mt-14">
        <CreationsGallery
          items={items.map((i) => ({
            id: i.id,
            title: i.title,
            description: i.description,
            category: i.category,
            imageUrl: i.imageUrl,
          }))}
        />
      </div>
    </div>
  );
}
