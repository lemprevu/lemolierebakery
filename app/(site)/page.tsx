import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/site/Reveal";
import SectionLabel from "@/components/site/SectionLabel";
import PhraseFrench from "@/components/site/PhraseFrench";
import GalleryCard from "@/components/site/GalleryCard";
import PortraitWatermark from "@/components/site/PortraitWatermark";
import PlaceholderImage from "@/components/site/PlaceholderImage";
import { patisserie, trompeLoeil, savory, interior } from "@/lib/media-manifest";
import { getSettings } from "@/lib/settings";

export default async function Home() {
  const settings = await getSettings();

  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[92vh] items-end overflow-hidden bg-noir">
        <Image
          src={patisserie[5].src}
          alt={patisserie[5].alt}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-noir via-noir/40 to-noir/10" />

        <div className="relative mx-auto w-full max-w-7xl px-6 pb-20 pt-40 lg:px-10">
          <Reveal>
            <span className="font-sans text-xs uppercase tracking-[0.35em] text-orange-soft">
              Palm Beach Gardens · Florida
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-4 max-w-2xl font-serif text-5xl leading-[1.05] text-ivoire sm:text-6xl lg:text-7xl">
              A little piece
              <br />
              of France.
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-md font-sans text-lg text-ivoire/80">
              French pâtisserie, artisan creations and a certain taste for
              beautiful things.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <PhraseFrench tone="light" className="mt-4 max-w-md">
              {settings.hero_phrase}
            </PhraseFrench>
          </Reveal>
          <Reveal delay={0.4}>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/la-maison"
                className="rounded-sm bg-ivoire px-7 py-3.5 font-sans text-sm uppercase tracking-[0.15em] text-noir transition-colors hover:bg-orange-soft"
              >
                Discover the Maison
              </Link>
              <Link
                href="/events"
                className="rounded-sm border border-ivoire/40 px-7 py-3.5 font-sans text-sm uppercase tracking-[0.15em] text-ivoire transition-colors hover:border-ivoire"
              >
                Plan Something Special
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* LA MAISON */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:gap-20 lg:px-10">
          <Reveal>
            <SectionLabel>La Maison</SectionLabel>
            <h2 className="mt-4 font-serif text-4xl leading-[1.1] sm:text-5xl">
              French tradition, with a little Palm Beach sunshine.
            </h2>
            <p className="mt-6 max-w-md font-sans text-base leading-relaxed text-noir/70">
              Le Molière is a French Maison — pâtisserie, viennoiserie, a
              proper lunch, artisan creations and a small selection of French
              favorites, all made the way a Maison should make them: by hand,
              with time, and without shortcuts.
            </p>
            <PhraseFrench className="mt-6 max-w-md">
              Nous ne cherchons pas à réinventer la France. Seulement à en
              partager un peu.
            </PhraseFrench>
            <Link
              href="/la-maison"
              className="mt-8 inline-block font-sans text-sm uppercase tracking-[0.15em] text-orange underline decoration-orange/40 underline-offset-4 transition-colors hover:text-noir"
            >
              Discover La Maison
            </Link>
          </Reveal>

          <Reveal delay={0.15} className="relative">
            <div className="relative grid grid-cols-5 grid-rows-5 gap-3">
              <div className="relative col-span-3 row-span-5 overflow-hidden">
                <Image
                  src={interior[0].src}
                  alt={interior[0].alt}
                  fill
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  className="object-cover"
                />
              </div>
              <div className="relative col-span-2 row-span-3 col-start-4 overflow-hidden">
                <Image
                  src={interior[1].src}
                  alt={interior[1].alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, 60vw"
                  className="object-cover"
                />
              </div>
              <div className="relative col-span-2 row-span-2 col-start-4 row-start-4 overflow-hidden">
                <Image
                  src={patisserie[6].src}
                  alt={patisserie[6].alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, 60vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PATISSERIE */}
      <section className="bg-porcelaine py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal className="mx-auto max-w-2xl text-center">
            <SectionLabel>Notre Pâtisserie</SectionLabel>
            <h2 className="mt-4 font-serif text-4xl leading-[1.1] sm:text-5xl">
              First with the eyes. Then comes the first bite.
            </h2>
            <PhraseFrench className="mt-6 justify-center">
              D&apos;abord avec les yeux. Puis vient la première bouchée.
            </PhraseFrench>
          </Reveal>

          <div className="mt-16 grid grid-cols-2 gap-3 lg:grid-cols-3">
            {patisserie.slice(0, 6).map((item, i) => (
              <Reveal key={item.src} delay={i * 0.05}>
                <GalleryCard asset={item} />
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 text-center">
            <Link
              href="/patisserie"
              className="inline-block rounded-sm bg-noir px-7 py-3.5 font-sans text-sm uppercase tracking-[0.15em] text-ivoire transition-colors hover:bg-orange"
            >
              Explore our creations
            </Link>
          </Reveal>
        </div>
      </section>

      {/* TROMPE-L'OEIL */}
      <section className="relative overflow-hidden bg-noir py-24 text-ivoire lg:py-32">
        <PortraitWatermark opacityClassName="opacity-[0.07]" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal className="mx-auto max-w-2xl text-center">
            <SectionLabel tone="light">Le Trompe-l&apos;œil</SectionLabel>
            <h2 className="mt-4 font-serif text-4xl leading-[1.1] sm:text-5xl">
              Not everything is what it seems.
            </h2>
            <p className="mt-5 font-sans text-base text-ivoire/70">
              An illusion for the eyes. A pâtisserie for the senses.
            </p>
            <PhraseFrench tone="light" className="mt-6 justify-center">
              Tromper les yeux. Convaincre le cœur.
            </PhraseFrench>
          </Reveal>

          <div className="mt-16 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {trompeLoeil.slice(0, 4).map((item, i) => (
              <Reveal key={item.src} delay={i * 0.05}>
                <GalleryCard
                  asset={item}
                  aspect="aspect-square"
                  hoverPromptA="What do you see?"
                  hoverPromptB="Now, taste it."
                />
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 text-center">
            <Link
              href="/trompe-loeil"
              className="inline-block rounded-sm border border-ivoire/40 px-7 py-3.5 font-sans text-sm uppercase tracking-[0.15em] text-ivoire transition-colors hover:border-ivoire"
            >
              See the illusions
            </Link>
          </Reveal>
        </div>
      </section>

      {/* LE SAVORY */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:items-center lg:gap-20 lg:px-10">
          <Reveal className="relative aspect-[4/5] overflow-hidden lg:order-2">
            <Image
              src={savory[0].src}
              alt={savory[0].alt}
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
          </Reveal>

          <Reveal className="lg:order-1">
            <SectionLabel>Le Savory</SectionLabel>
            <h2 className="mt-4 font-serif text-4xl leading-[1.1] sm:text-5xl">
              A French lunch, without the flight to Paris.
            </h2>
            <PhraseFrench className="mt-6 max-w-md">
              Le déjeuner mérite lui aussi un peu d&apos;élégance.
            </PhraseFrench>
            <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-2 font-sans text-sm text-noir/70">
              <li>French Baguette Sandwiches</li>
              <li>Croissant Sandwiches</li>
              <li>Quiches</li>
              <li>Homemade French Soups</li>
              <li>Salads</li>
              <li>Savory Dishes</li>
            </ul>
            <p className="mt-6 max-w-md font-sans text-sm italic text-noir/60">
              Entre deux pâtisseries, il faut parfois savoir être
              raisonnable. Enfin, presque.
            </p>
            <Link
              href="/le-savory"
              className="mt-8 inline-block font-sans text-sm uppercase tracking-[0.15em] text-orange underline decoration-orange/40 underline-offset-4 transition-colors hover:text-noir"
            >
              See Le Savory
            </Link>
          </Reveal>
        </div>
      </section>

      {/* LE PETIT MARCHE */}
      <section className="bg-porcelaine py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal className="mx-auto max-w-2xl text-center">
            <SectionLabel>Le Petit Marché</SectionLabel>
            <h2 className="mt-4 font-serif text-4xl leading-[1.1] sm:text-5xl">
              A few treasures to take home.
            </h2>
            <p className="mt-5 font-sans text-base text-noir/70">
              French favorites, artisan products and carefully selected local
              discoveries.
            </p>
            <PhraseFrench className="mt-6 justify-center">
              Un petit goût d&apos;ailleurs à emporter chez soi.
            </PhraseFrench>
          </Reveal>

          <div className="mt-16 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <PlaceholderImage label="French pantry favorites" className="aspect-[4/5]" />
            <PlaceholderImage label="Artisan products" className="aspect-[4/5]" />
            <PlaceholderImage label="Local discoveries" className="aspect-[4/5]" />
          </div>

          <Reveal className="mt-12 text-center">
            <Link
              href="/le-petit-marche"
              className="inline-block font-sans text-sm uppercase tracking-[0.15em] text-orange underline decoration-orange/40 underline-offset-4 transition-colors hover:text-noir"
            >
              Discover it in our Maison
            </Link>
          </Reveal>
        </div>
      </section>

      {/* EVENTS */}
      <section className="relative overflow-hidden bg-noir py-24 text-ivoire lg:py-32">
        <PortraitWatermark opacityClassName="opacity-[0.05]" />
        <div className="relative mx-auto max-w-3xl px-6 text-center lg:px-10">
          <Reveal>
            <SectionLabel tone="light">Les Beaux Moments</SectionLabel>
            <h2 className="mt-4 font-serif text-4xl leading-[1.1] sm:text-5xl">
              Some tables deserve something special.
            </h2>
            <PhraseFrench tone="light" className="mt-6 justify-center">
              Les beaux moments ont souvent une table au milieu.
            </PhraseFrench>
            <p className="mx-auto mt-6 max-w-lg font-sans text-sm text-ivoire/60">
              Birthdays, private celebrations, business gatherings, brunches
              and special occasions — custom pastry selections and savory
              preparations, discussed with you directly.
            </p>
            <p className="mt-4 font-sans text-sm italic text-ivoire/50">
              Dites-nous ce que vous préparez. Nous vous dirons ce que nous
              pouvons imaginer ensemble.
            </p>
            <Link
              href="/request"
              className="mt-8 inline-block rounded-sm bg-orange px-7 py-3.5 font-sans text-sm uppercase tracking-[0.15em] text-ivoire transition-colors hover:bg-orange-soft"
            >
              Tell us about your event
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
