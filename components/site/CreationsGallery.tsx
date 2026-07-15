"use client";

import { useState } from "react";
import Image from "next/image";

const CATEGORY_LABELS: Record<string, string> = {
  PATISSERIE: "Pâtisserie",
  TROMPE_LOEIL: "Trompe-l'œil",
  CUSTOM_CAKE: "Custom Cakes",
  EVENT: "Events",
  SAVORY: "Savory",
};

export type CreationItem = {
  id: string;
  title: string;
  description: string | null;
  category: string;
  imageUrl: string;
};

export default function CreationsGallery({ items }: { items: CreationItem[] }) {
  const [active, setActive] = useState<string | null>(null);
  const categories = Array.from(new Set(items.map((i) => i.category)));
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
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setActive(c)}
            className={`rounded-full px-4 py-1.5 font-sans text-xs uppercase tracking-[0.1em] ${
              active === c ? "bg-noir text-ivoire" : "bg-noir/5 text-noir/60 hover:bg-noir/10"
            }`}
          >
            {CATEGORY_LABELS[c] ?? c}
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {filtered.map((item) => (
          <div key={item.id} className="group relative aspect-[4/5] overflow-hidden">
            <Image
              src={item.imageUrl}
              alt={item.title}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-noir/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <p className="font-serif text-lg text-ivoire">{item.title}</p>
              {item.description && (
                <p className="mt-0.5 font-sans text-xs text-ivoire/70">{item.description}</p>
              )}
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-10 text-center font-sans text-sm text-noir/50">
          Nothing in this category yet.
        </p>
      )}
    </div>
  );
}
