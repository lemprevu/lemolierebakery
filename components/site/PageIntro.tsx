import type { ReactNode } from "react";
import SectionLabel from "./SectionLabel";
import PhraseFrench from "./PhraseFrench";
import Reveal from "./Reveal";

export default function PageIntro({
  label,
  title,
  subtitle,
  phrase,
  tone = "dark",
}: {
  label: string;
  title: ReactNode;
  subtitle?: string;
  phrase?: string;
  tone?: "dark" | "light";
}) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <SectionLabel tone={tone}>{label}</SectionLabel>
      <h1 className="mt-4 font-serif text-4xl leading-[1.1] sm:text-5xl">{title}</h1>
      {subtitle && (
        <p className={`mt-5 font-sans text-base ${tone === "dark" ? "text-noir/70" : "text-ivoire/70"}`}>
          {subtitle}
        </p>
      )}
      {phrase && (
        <PhraseFrench tone={tone} className="mt-6 justify-center">
          {phrase}
        </PhraseFrench>
      )}
    </Reveal>
  );
}
