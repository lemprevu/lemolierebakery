import type { Metadata } from "next";
import PageIntro from "@/components/site/PageIntro";
import PlaceholderImage from "@/components/site/PlaceholderImage";
import Reveal from "@/components/site/Reveal";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Le Petit Marché",
  description:
    "A small selection of French favorites and artisan products available in the Maison — Le Molière, Palm Beach Gardens.",
};

export default function LePetitMarchePage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-20 lg:px-10 lg:py-28">
      <PageIntro
        label="Le Petit Marché"
        title="A few treasures to take home."
        subtitle="French favorites, artisan products and carefully selected local discoveries."
        phrase="Un petit goût d'ailleurs à emporter chez soi."
      />

      <div className="mt-16 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <PlaceholderImage label="French pantry favorites" className="aspect-[4/5]" />
        <PlaceholderImage label="Artisan products" className="aspect-[4/5]" />
        <PlaceholderImage label="Local discoveries" className="aspect-[4/5]" />
      </div>

      <Reveal className="mx-auto mt-16 max-w-xl text-center">
        <p className="font-sans text-sm text-noir/60">
          Le Petit Marché isn&apos;t an online shop — it&apos;s a small curated corner
          of the Maison. Selections change, and the best way to see what&apos;s
          currently on the shelf is to stop by.
        </p>
        <Link
          href="/visit-us"
          className="mt-6 inline-block rounded-sm bg-noir px-7 py-3.5 font-sans text-sm uppercase tracking-[0.15em] text-ivoire transition-colors hover:bg-orange"
        >
          Discover it in our Maison
        </Link>
      </Reveal>
    </div>
  );
}
