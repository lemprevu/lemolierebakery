"use client";

import { useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  addGalleryItem,
  toggleGalleryVisibility,
  deleteGalleryItem,
} from "@/lib/actions/admin-gallery";
import ConfirmDialog from "./ConfirmDialog";

const CATEGORIES = [
  { value: "PATISSERIE", label: "Pâtisserie" },
  { value: "TROMPE_LOEIL", label: "Trompe-l'œil" },
  { value: "CUSTOM_CAKE", label: "Custom Cake" },
  { value: "EVENT", label: "Event" },
  { value: "SAVORY", label: "Savory" },
];

export type GalleryItemView = {
  id: string;
  title: string;
  description: string | null;
  category: string;
  imageUrl: string;
  visible: boolean;
};

export default function GalleryManager({ items }: { items: GalleryItemView[] }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<GalleryItemView | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const onSubmit = (formData: FormData) => {
    setError(null);
    startTransition(async () => {
      try {
        await addGalleryItem(formData);
        formRef.current?.reset();
        router.refresh();
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong.");
      }
    });
  };

  const onToggle = (item: GalleryItemView) => {
    startTransition(async () => {
      await toggleGalleryVisibility(item.id, !item.visible);
      router.refresh();
    });
  };

  const onDelete = () => {
    if (!deleteTarget) return;
    startTransition(async () => {
      await deleteGalleryItem(deleteTarget.id);
      setDeleteTarget(null);
      router.refresh();
    });
  };

  return (
    <div className="space-y-8">
      <form
        ref={formRef}
        action={onSubmit}
        className="grid gap-4 rounded-sm border border-noir/10 bg-porcelaine p-6 sm:grid-cols-2"
      >
        <div>
          <label className="block font-sans text-xs uppercase tracking-[0.08em] text-noir/50">Title</label>
          <input
            name="title"
            required
            className="mt-1 w-full rounded-sm border border-noir/20 bg-ivoire px-3 py-2 font-sans text-sm focus:border-orange focus:outline-none"
          />
        </div>
        <div>
          <label className="block font-sans text-xs uppercase tracking-[0.08em] text-noir/50">Category</label>
          <select
            name="category"
            required
            className="mt-1 w-full rounded-sm border border-noir/20 bg-ivoire px-3 py-2 font-sans text-sm focus:border-orange focus:outline-none"
          >
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="block font-sans text-xs uppercase tracking-[0.08em] text-noir/50">
            Description (optional)
          </label>
          <textarea
            name="description"
            rows={2}
            className="mt-1 w-full rounded-sm border border-noir/20 bg-ivoire px-3 py-2 font-sans text-sm focus:border-orange focus:outline-none"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block font-sans text-xs uppercase tracking-[0.08em] text-noir/50">Photograph</label>
          <input
            name="image"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            required
            className="mt-1 w-full font-sans text-sm"
          />
        </div>
        {error && <p className="font-sans text-sm text-rouge-fr sm:col-span-2">{error}</p>}
        <button
          type="submit"
          disabled={isPending}
          className="self-start rounded-sm bg-noir px-5 py-2.5 font-sans text-sm text-ivoire hover:bg-orange disabled:opacity-50 sm:col-span-2"
        >
          {isPending ? "Adding..." : "Add to Gallery"}
        </button>
      </form>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {items.map((item) => (
          <div key={item.id} className="overflow-hidden rounded-sm border border-noir/10 bg-porcelaine">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.imageUrl} alt={item.title} className="aspect-square w-full object-cover" />
            <div className="p-3">
              <p className="font-serif text-sm text-noir">{item.title}</p>
              <p className="font-sans text-xs text-noir/40">
                {CATEGORIES.find((c) => c.value === item.category)?.label}
              </p>
              <div className="mt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => onToggle(item)}
                  disabled={isPending}
                  className="rounded-sm border border-noir/20 px-2 py-1 font-sans text-xs text-noir hover:border-noir disabled:opacity-50"
                >
                  {item.visible ? "Hide" : "Show"}
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(item)}
                  disabled={isPending}
                  className="rounded-sm border border-rouge-fr/30 px-2 py-1 font-sans text-xs text-rouge-fr hover:bg-rouge-fr/10 disabled:opacity-50"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {deleteTarget && (
        <ConfirmDialog
          title={`Delete "${deleteTarget.title}"?`}
          description="This photograph will be permanently removed from the gallery."
          confirmLabel="Delete"
          busy={isPending}
          onCancel={() => setDeleteTarget(null)}
          onConfirm={onDelete}
        />
      )}
    </div>
  );
}
