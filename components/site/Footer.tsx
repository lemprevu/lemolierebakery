import Link from "next/link";
import PortraitWatermark from "./PortraitWatermark";
import TricolorRule from "./TricolorRule";
import { getSettings } from "@/lib/settings";
import { siteConfig } from "@/lib/site-config";

const FOOTER_LINKS = [
  { href: "/la-maison", label: "La Maison" },
  { href: "/patisserie", label: "Pâtisserie" },
  { href: "/trompe-loeil", label: "Trompe-l'œil" },
  { href: "/le-savory", label: "Le Savory" },
  { href: "/le-petit-marche", label: "Le Petit Marché" },
  { href: "/events", label: "Events" },
  { href: "/custom-cakes", label: "Custom Cakes" },
  { href: "/creations", label: "Nos Créations" },
  { href: "/visit-us", label: "Visit Us" },
];

export default async function Footer() {
  const settings = await getSettings();

  return (
    <footer className="relative overflow-hidden bg-noir text-ivoire">
      <PortraitWatermark opacityClassName="opacity-[0.05]" />

      <div className="relative mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-serif text-3xl leading-tight sm:text-4xl">
            La gourmandise
            <br />
            mérite toujours
            <br />
            le dernier mot.
          </p>
          <p className="mt-4 font-sans text-xs uppercase tracking-[0.2em] text-ivoire/45">
            Gourmandise should always have the final word.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-10 border-t border-ivoire/10 pt-12 sm:grid-cols-3 lg:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <span className="font-serif text-xl">Le Molière</span>
            <p className="mt-2 font-sans text-xs uppercase tracking-[0.15em] text-ivoire/45">
              French Café &amp; Bakery
            </p>
          </div>

          <nav className="flex flex-col gap-2.5">
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-sans text-sm text-ivoire/70 transition-colors hover:text-orange-soft"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-2.5 font-sans text-sm text-ivoire/70">
            <span>{siteConfig.city}</span>
            <span>{settings.address_line || "Full address on request"}</span>
            <span>{settings.hours}</span>
            <span>{settings.phone || "Phone number coming soon"}</span>
          </div>

          <div className="flex flex-col gap-2.5 font-sans text-sm text-ivoire/70">
            <a
              href={settings.instagram_url}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-orange-soft"
            >
              Instagram
            </a>
            {settings.facebook_url && (
              <a
                href={settings.facebook_url}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-orange-soft"
              >
                Facebook
              </a>
            )}
            <Link href="/request" className="transition-colors hover:text-orange-soft">
              Make a Request
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center gap-4 border-t border-ivoire/10 pt-8 sm:flex-row sm:justify-between">
          <TricolorRule />
          <p className="font-sans text-xs text-ivoire/35">
            © {new Date().getFullYear()} Le Molière French Café &amp; Bakery
          </p>
        </div>
      </div>
    </footer>
  );
}
