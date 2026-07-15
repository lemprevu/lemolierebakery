import type { Metadata } from "next";
import PageIntro from "@/components/site/PageIntro";
import Reveal from "@/components/site/Reveal";
import { getSettings } from "@/lib/settings";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Visit Us",
  description:
    "Visit Le Molière French Café & Bakery in Palm Beach Gardens, FL — hours, address, phone and directions.",
};

export default async function VisitUsPage() {
  const settings = await getSettings();
  const hasAddress = Boolean(settings.address_line);
  const hasPhone = Boolean(settings.phone);

  return (
    <div className="mx-auto max-w-3xl px-6 py-20 lg:px-10 lg:py-28">
      <PageIntro
        label="Visit Us"
        title="Come for a coffee. Stay for the croissant."
        phrase="Les meilleures rencontres commencent rarement avec une réservation."
      />

      <Reveal className="mt-16 grid gap-8 rounded-sm border border-noir/10 bg-porcelaine p-8 text-center sm:grid-cols-2 sm:text-left">
        <div>
          <p className="font-sans text-xs uppercase tracking-[0.1em] text-noir/40">Address</p>
          <p className="mt-1 font-serif text-lg">{siteConfig.city}</p>
          <p className="font-sans text-sm text-noir/60">
            {hasAddress ? settings.address_line : "Full address available by phone or Instagram"}
          </p>
        </div>
        <div>
          <p className="font-sans text-xs uppercase tracking-[0.1em] text-noir/40">Hours</p>
          <p className="mt-1 font-sans text-sm text-noir/70">{settings.hours}</p>
        </div>
        <div>
          <p className="font-sans text-xs uppercase tracking-[0.1em] text-noir/40">Phone</p>
          <p className="mt-1 font-sans text-sm text-noir/70">
            {hasPhone ? settings.phone : "Coming soon"}
          </p>
        </div>
        <div>
          <p className="font-sans text-xs uppercase tracking-[0.1em] text-noir/40">Instagram</p>
          <a
            href={settings.instagram_url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 block font-sans text-sm text-orange underline decoration-orange/40 underline-offset-4"
          >
            @lemolierecafebakery
          </a>
        </div>
      </Reveal>

      <Reveal delay={0.1} className="mt-10 flex flex-wrap justify-center gap-4">
        {hasAddress && (
          <a
            href={`https://maps.google.com/?q=${encodeURIComponent(settings.address_line)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-sm bg-noir px-7 py-3.5 font-sans text-sm uppercase tracking-[0.15em] text-ivoire transition-colors hover:bg-orange"
          >
            Get Directions
          </a>
        )}
        {hasPhone && (
          <a
            href={`tel:${settings.phone}`}
            className="rounded-sm border border-noir/30 px-7 py-3.5 font-sans text-sm uppercase tracking-[0.15em] text-noir transition-colors hover:border-noir"
          >
            Call Le Molière
          </a>
        )}
        <a
          href={settings.instagram_url}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-sm border border-noir/30 px-7 py-3.5 font-sans text-sm uppercase tracking-[0.15em] text-noir transition-colors hover:border-noir"
        >
          Follow our Maison
        </a>
      </Reveal>
    </div>
  );
}
