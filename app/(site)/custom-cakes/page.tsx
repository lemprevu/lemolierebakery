import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageIntro from "@/components/site/PageIntro";
import Reveal from "@/components/site/Reveal";
import TricolorRule from "@/components/site/TricolorRule";
import { events, trompeLoeil } from "@/lib/media-manifest";

export const metadata: Metadata = {
  title: "Custom Cakes",
  description:
    "Custom cakes from Le Molière, Palm Beach Gardens — tell us your idea, our team reviews it and calls you directly to discuss the details.",
};

const STEPS = [
  { n: "01", title: "Imagine", text: "Tell us what you have in mind." },
  { n: "02", title: "We Review", text: "Our team carefully reviews your request." },
  { n: "03", title: "Let's Talk", text: "We contact you directly to discuss the details." },
  { n: "04", title: "Confirmation", text: "Once everything is agreed, our team confirms your request." },
];

export default function CustomCakesPage() {
  return (
    <div className="pb-24">
      <div className="mx-auto max-w-4xl px-6 pt-20 lg:px-10 lg:pt-28">
        <PageIntro
          label="Custom Cakes"
          title="Your idea. Our savoir-faire."
          phrase="Les plus belles créations commencent souvent par une idée."
        />
      </div>

      <div className="mx-auto mt-16 grid max-w-6xl gap-3 px-6 sm:grid-cols-2 lg:px-10">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image src={events[0].src} alt={events[0].alt} fill sizes="50vw" className="object-cover" />
        </div>
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image src={trompeLoeil[0].src} alt={trompeLoeil[0].alt} fill sizes="50vw" className="object-cover" />
        </div>
      </div>

      <div className="mx-auto mt-24 max-w-4xl px-6 lg:px-10">
        <Reveal className="text-center">
          <p className="font-sans text-sm text-noir/60">
            You don&apos;t place an order for a custom cake — you send us a
            request. Our team reviews the details and inspiration
            photographs, calls you to discuss the design, flavor and price,
            and only then is your request manually confirmed.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <Reveal key={step.n} delay={i * 0.08}>
              <p className="font-serif text-3xl text-orange">{step.n}</p>
              <TricolorRule className="my-3" />
              <h3 className="font-serif text-xl">{step.title}</h3>
              <p className="mt-2 font-sans text-sm text-noir/60">{step.text}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 text-center">
          <p className="font-sans text-sm italic text-noir/60">
            Entre une idée et une création, il y a toujours une conversation.
          </p>
          <Link
            href="/request"
            className="mt-8 inline-block rounded-sm bg-noir px-7 py-3.5 font-sans text-sm uppercase tracking-[0.15em] text-ivoire transition-colors hover:bg-orange"
          >
            Start Your Request
          </Link>
        </Reveal>
      </div>
    </div>
  );
}
