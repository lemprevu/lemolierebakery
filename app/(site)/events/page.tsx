import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageIntro from "@/components/site/PageIntro";
import Reveal from "@/components/site/Reveal";
import { events } from "@/lib/media-manifest";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Birthdays, private celebrations, business gatherings and brunches — custom pastry and savory preparations from Le Molière, Palm Beach Gardens.",
};

const OCCASIONS = [
  "Birthdays",
  "Private Celebrations",
  "Business Gatherings",
  "Brunches",
  "Special Occasions",
  "Custom Pastry Selections",
  "Sandwich Preparations",
  "Savory Preparations",
];

export default function EventsPage() {
  return (
    <div className="pb-24">
      <div className="mx-auto max-w-4xl px-6 pt-20 lg:px-10 lg:pt-28">
        <PageIntro
          label="Les Beaux Moments"
          title="Some tables deserve something special."
          phrase="Les beaux moments ont souvent une table au milieu."
        />
      </div>

      <div className="mx-auto mt-16 grid max-w-6xl gap-3 px-6 sm:grid-cols-2 lg:px-10">
        {events.map((item) => (
          <div key={item.src} className="relative aspect-[4/3] overflow-hidden">
            <Image src={item.src} alt={item.alt} fill sizes="50vw" className="object-cover" />
          </div>
        ))}
      </div>

      <div className="mx-auto mt-20 max-w-2xl px-6 text-center lg:px-10">
        <Reveal>
          <ul className="mx-auto grid max-w-md grid-cols-2 gap-x-6 gap-y-3 text-left font-sans text-base text-noir/70">
            {OCCASIONS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-8 font-sans text-sm text-noir/50">
            We never promise a request is automatically accepted — every
            occasion is discussed with you directly before anything is
            confirmed.
          </p>
          <p className="mt-4 font-sans text-sm italic text-noir/60">
            Dites-nous ce que vous préparez. Nous vous dirons ce que nous
            pouvons imaginer ensemble.
          </p>
          <Link
            href="/request"
            className="mt-8 inline-block rounded-sm bg-noir px-7 py-3.5 font-sans text-sm uppercase tracking-[0.15em] text-ivoire transition-colors hover:bg-orange"
          >
            Tell us about your event
          </Link>
        </Reveal>
      </div>
    </div>
  );
}
