import type { Metadata } from "next";
import Image from "next/image";
import PageIntro from "@/components/site/PageIntro";
import Reveal from "@/components/site/Reveal";
import { savory } from "@/lib/media-manifest";

export const metadata: Metadata = {
  title: "Le Savory",
  description:
    "French baguette sandwiches, croissant sandwiches, quiches, homemade soups and salads at Le Molière, Palm Beach Gardens.",
};

const MENU = [
  "French Baguette Sandwiches",
  "Croissant Sandwiches",
  "Quiches",
  "Homemade French Soups",
  "Salads",
  "Savory Dishes",
];

export default function LeSavoryPage() {
  return (
    <div className="pb-24">
      <div className="mx-auto max-w-4xl px-6 pt-20 lg:px-10 lg:pt-28">
        <PageIntro
          label="Le Savory"
          title="A French lunch, without the flight to Paris."
          phrase="Le déjeuner mérite lui aussi un peu d'élégance."
        />
      </div>

      <div className="mx-auto mt-16 max-w-6xl px-6 lg:px-10">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative aspect-[3/4] overflow-hidden sm:col-span-2 sm:row-span-2 lg:aspect-auto">
            <Image
              src={savory[0].src}
              alt={savory[0].alt}
              fill
              sizes="(min-width: 1024px) 50vw, 90vw"
              className="object-cover"
            />
          </div>
          {savory.slice(1, 5).map((item) => (
            <div key={item.src} className="relative aspect-square overflow-hidden">
              <Image src={item.src} alt={item.alt} fill sizes="25vw" className="object-cover" />
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-20 max-w-3xl px-6 text-center lg:px-10">
        <Reveal>
          <h2 className="font-serif text-2xl">On the menu</h2>
          <ul className="mx-auto mt-6 grid max-w-md grid-cols-2 gap-x-6 gap-y-3 text-left font-sans text-base text-noir/70">
            {MENU.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-10 font-sans text-sm italic text-noir/60">
            Entre deux pâtisseries, il faut parfois savoir être raisonnable.
            Enfin, presque.
          </p>
        </Reveal>
      </div>
    </div>
  );
}
