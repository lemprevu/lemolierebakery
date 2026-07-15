"use client";

import { useState } from "react";
import GalleryCard from "./GalleryCard";
import type { MediaAsset } from "@/lib/media-manifest";

const CATEGORIES = ["Viennoiseries", "Pâtisseries", "Tarts", "Cakes"] as const;

export default function PatisserieGallery({
  items,
}: {
  items: { asset: MediaAsset; title: string; category: (typeof CATEGORIES)[number] }[];
}) {
  const [active, setActive] = useState<(typeof CATEGORIES)[number] | null>(null);
  const filtered = active ? items.filter((i) => i.category === active) : items;

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2">
        <button
          type="button"
          onClick={() => setActive(null)}
          className={`rounded-full px-4 py-1.5 font-sans text-xs uppercase tracking-[0.1em] ${
            !active ? "bg-noir text-ivoire" : "bg-noir/5 text-noir/60 hover:bg-noir/10"
          }`}
        >
          All
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setActive(c)}
            className={`rounded-full px-4 py-1.5 font-sans text-xs uppercase tracking-[0.1em] ${
              active === c ? "bg-noir text-ivoire" : "bg-noir/5 text-noir/60 hover:bg-noir/10"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-3">
        {filtered.map((item) => (
          <GalleryCard key={item.asset.src} asset={item.asset} title={item.title} />
        ))}
      </div>
    </div>
  );
}
