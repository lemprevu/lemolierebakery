"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { MediaAsset } from "@/lib/media-manifest";

export default function GalleryCard({
  asset,
  title,
  hoverPromptA,
  hoverPromptB,
  aspect = "aspect-[4/5]",
}: {
  asset: MediaAsset;
  title?: string;
  hoverPromptA?: string;
  hoverPromptB?: string;
  aspect?: string;
}) {
  const [revealed, setRevealed] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleEnter = () => {
    timer.current = setTimeout(() => setRevealed(true), 700);
  };

  const handleLeave = () => {
    setRevealed(false);
    if (timer.current) clearTimeout(timer.current);
  };

  return (
    <div
      className={`group relative overflow-hidden ${aspect}`}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <Image
        src={asset.src}
        alt={asset.alt}
        fill
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-noir/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      {title && !hoverPromptA && (
        <div className="absolute inset-x-0 bottom-0 p-4">
          <p className="font-serif text-lg text-ivoire opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            {title}
          </p>
        </div>
      )}

      {hoverPromptA && (
        <div className="absolute inset-0 flex items-center justify-center bg-noir/0 transition-colors duration-500 group-hover:bg-noir/40">
          <span
            key={revealed ? "b" : "a"}
            className={`font-serif text-xl italic text-ivoire opacity-0 transition-all duration-500 group-hover:opacity-100`}
          >
            {revealed ? hoverPromptB : hoverPromptA}
          </span>
        </div>
      )}
    </div>
  );
}
