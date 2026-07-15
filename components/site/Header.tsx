"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import PortraitWatermark from "./PortraitWatermark";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/la-maison", label: "La Maison" },
  { href: "/patisserie", label: "Pâtisserie" },
  { href: "/trompe-loeil", label: "Trompe-l'œil" },
  { href: "/le-savory", label: "Le Savory" },
  { href: "/le-petit-marche", label: "Le Petit Marché" },
  { href: "/events", label: "Events" },
  { href: "/custom-cakes", label: "Custom Cakes" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
        scrolled
          ? "border-noir/10 bg-ivoire/85 py-2 backdrop-blur-md"
          : "border-transparent bg-ivoire/60 py-4 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 lg:px-10">
        <Link href="/" className="flex flex-col leading-none">
          <span className="font-serif text-xl tracking-wide text-noir sm:text-2xl">
            Le Molière
          </span>
          <span className="mt-0.5 hidden font-sans text-[0.6rem] uppercase tracking-[0.25em] text-noir/50 sm:block">
            French Café &amp; Bakery
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-sans text-[0.8rem] uppercase tracking-[0.12em] text-noir/75 transition-colors hover:text-orange"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <Link
            href="/visit-us"
            className="font-sans text-[0.8rem] uppercase tracking-[0.12em] text-noir/75 transition-colors hover:text-orange"
          >
            Visit Us
          </Link>
          <Link
            href="/request"
            className="rounded-sm bg-noir px-5 py-2.5 font-sans text-[0.8rem] uppercase tracking-[0.12em] text-ivoire transition-colors hover:bg-orange"
          >
            Make a Request
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          className="flex flex-col gap-1.5 p-2 lg:hidden"
          aria-label="Open menu"
          aria-expanded={menuOpen}
        >
          <span className="h-[1.5px] w-6 bg-noir" />
          <span className="h-[1.5px] w-6 bg-noir" />
        </button>
      </div>

      {menuOpen && (
        <div className="fixed inset-0 z-[60] flex flex-col bg-noir text-ivoire lg:hidden">
          <PortraitWatermark opacityClassName="opacity-[0.06]" />
          <div className="relative flex items-center justify-between px-5 py-4">
            <span className="font-serif text-xl">Le Molière</span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="p-2 font-sans text-2xl leading-none"
            >
              &times;
            </button>
          </div>
          <nav className="relative flex flex-1 flex-col justify-center gap-6 px-8 pb-20">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-serif text-3xl"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-6 flex flex-col gap-4 border-t border-ivoire/15 pt-6">
              <Link
                href="/visit-us"
                onClick={() => setMenuOpen(false)}
                className="font-sans text-sm uppercase tracking-[0.15em] text-ivoire/80"
              >
                Visit Us
              </Link>
              <Link
                href="/request"
                onClick={() => setMenuOpen(false)}
                className="inline-block w-fit rounded-sm bg-orange px-6 py-3 font-sans text-sm uppercase tracking-[0.15em] text-ivoire"
              >
                Make a Request
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
