import Image from "next/image";
import { logos } from "@/lib/media-manifest";

// Decorative use of the real Le Molière logo artwork (portrait medallion) as a
// low-opacity background texture. The logo itself is never redrawn or altered —
// only cropped/scaled/faded via CSS, on dark backgrounds where it was designed
// to sit, so it reads as an engraving rather than a stray logo file.
export default function PortraitWatermark({
  className = "",
  opacityClassName = "opacity-[0.08]",
}: {
  className?: string;
  opacityClassName?: string;
}) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <Image
        src={logos.medallionMacarons.src}
        alt=""
        fill
        sizes="100vw"
        className={`object-cover object-[60%_30%] scale-[1.4] ${opacityClassName} grayscale`}
      />
    </div>
  );
}
