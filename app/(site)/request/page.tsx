import type { Metadata } from "next";
import RequestFormWizard from "@/components/request/RequestFormWizard";
import SectionLabel from "@/components/site/SectionLabel";

export const metadata: Metadata = {
  title: "Make a Request",
  description:
    "Tell Le Molière what you imagine — custom cakes, events, pastry selections and savory preparations. Our team reviews every request and reaches out directly.",
};

export default function RequestPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-20 lg:px-10 lg:py-28">
      <div className="mb-14 text-center">
        <SectionLabel>Make a Request</SectionLabel>
        <h1 className="mt-4 font-serif text-4xl leading-[1.1] sm:text-5xl">
          Tell us what you imagine.
        </h1>
        <p className="mx-auto mt-4 max-w-lg font-sans text-base text-noir/70">
          This does not place an order. Our team reviews every request and
          calls or emails you directly to discuss the details.
        </p>
      </div>
      <RequestFormWizard />
    </div>
  );
}
