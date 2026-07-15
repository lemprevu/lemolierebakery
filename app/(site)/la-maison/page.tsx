import type { Metadata } from "next";
import Image from "next/image";
import PageIntro from "@/components/site/PageIntro";
import Reveal from "@/components/site/Reveal";
import PortraitWatermark from "@/components/site/PortraitWatermark";
import { interior, patisserie, hero } from "@/lib/media-manifest";

export const metadata: Metadata = {
  title: "La Maison",
  description:
    "Le Molière is a French Maison in Palm Beach Gardens, FL — pâtisserie, viennoiserie, a proper lunch, artisan creations and a small selection of French favorites.",
};

export default function LaMaisonPage() {
  return (
    <div className="pb-24">
      <div className="mx-auto max-w-4xl px-6 pt-20 lg:px-10 lg:pt-28">
        <PageIntro
          label="La Maison"
          title="French tradition, with a little Palm Beach sunshine."
          subtitle="A little piece of France, made by hand, every morning."
          phrase="Nous ne cherchons pas à réinventer la France. Seulement à en partager un peu."
        />
      </div>

      <div className="relative mx-auto mt-20 max-w-6xl overflow-hidden px-6 lg:px-10">
        <div className="relative grid grid-cols-5 grid-rows-6 gap-3 lg:h-[640px]">
          <div className="relative col-span-3 row-span-6 overflow-hidden">
            <Image src={interior[0].src} alt={interior[0].alt} fill sizes="60vw" className="object-cover" />
          </div>
          <div className="relative col-span-2 row-span-3 col-start-4 overflow-hidden">
            <Image src={hero[0].src} alt={hero[0].alt} fill sizes="35vw" className="object-cover" />
          </div>
          <div className="relative col-span-2 row-span-3 col-start-4 row-start-4 overflow-hidden">
            <Image src={interior[1].src} alt={interior[1].alt} fill sizes="35vw" className="object-cover" />
          </div>
        </div>
      </div>

      <div className="mx-auto mt-24 grid max-w-5xl gap-16 px-6 lg:grid-cols-2 lg:px-10">
        <Reveal>
          <h2 className="font-serif text-2xl">A Maison, not a bakery.</h2>
          <p className="mt-4 font-sans text-base leading-relaxed text-noir/70">
            Le Molière brings the daily rituals of a French Maison to Palm
            Beach Gardens — croissants folded by hand, pâtisserie built layer
            by layer, a proper lunch on French baguette, and small artisan
            creations that carry a little more imagination than the average
            bakery case. We keep a modest selection of French products
            alongside the counter, the kind you&apos;d find tucked into a Parisian
            épicerie.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-serif text-2xl">Savoir-faire, at a human pace.</h2>
          <p className="mt-4 font-sans text-base leading-relaxed text-noir/70">
            Nothing here is rushed. Doughs laminate overnight, fillings are
            made the same day they&apos;re used, and our trompe-l&apos;œil creations —
            pastries built to look like something else entirely — take the
            kind of patience that doesn&apos;t show up on a receipt. It shows up
            on the plate.
          </p>
        </Reveal>
      </div>

      <div className="relative mt-24 overflow-hidden bg-noir py-20 text-ivoire">
        <PortraitWatermark opacityClassName="opacity-[0.06]" />
        <div className="relative mx-auto max-w-3xl px-6 text-center lg:px-10">
          <Reveal>
            <p className="font-serif text-3xl leading-tight sm:text-4xl">
              Pâtisserie · Viennoiserie · Lunch
              <br />
              Artisan Creations · French Favorites
            </p>
          </Reveal>
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-4xl px-6 text-center lg:px-10">
        <Reveal>
          <div className="relative mx-auto aspect-[16/9] max-w-2xl overflow-hidden">
            <Image
              src={patisserie[6].src}
              alt={patisserie[6].alt}
              fill
              sizes="700px"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>
    </div>
  );
}
