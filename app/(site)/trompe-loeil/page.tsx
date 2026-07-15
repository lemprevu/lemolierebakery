import type { Metadata } from "next";
import PageIntro from "@/components/site/PageIntro";
import GalleryCard from "@/components/site/GalleryCard";
import Reveal from "@/components/site/Reveal";
import PortraitWatermark from "@/components/site/PortraitWatermark";
import { trompeLoeil } from "@/lib/media-manifest";

export const metadata: Metadata = {
  title: "Trompe-l'œil",
  description:
    "Le Molière's trompe-l'œil pastries — illusions for the eyes, pâtisserie for the senses. Palm Beach Gardens, FL.",
};

export default function TrompeLoeilPage() {
  return (
    <div className="relative overflow-hidden bg-noir py-20 text-ivoire lg:py-28">
      <PortraitWatermark opacityClassName="opacity-[0.06]" />
      <div className="relative mx-auto max-w-6xl px-6 lg:px-10">
        <PageIntro
          tone="light"
          label="Le Trompe-l'œil"
          title="Not everything is what it seems."
          subtitle="An illusion for the eyes. A pâtisserie for the senses."
          phrase="Tromper les yeux. Convaincre le cœur."
        />

        <div className="mt-16 grid grid-cols-2 gap-3 lg:grid-cols-3">
          {trompeLoeil.map((item, i) => (
            <Reveal key={item.src} delay={(i % 6) * 0.05}>
              <GalleryCard
                asset={item}
                aspect="aspect-square"
                hoverPromptA="What do you see?"
                hoverPromptB="Now, taste it."
              />
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
