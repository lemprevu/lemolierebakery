import { prisma } from "@/lib/db";
import GalleryManager from "@/components/admin/GalleryManager";

export default async function AdminGalleryPage() {
  const items = await prisma.galleryItem.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl text-noir">Gallery</h1>
        <p className="mt-1 font-sans text-sm text-noir/50">
          Manage the photographs shown on the public Créations page.
        </p>
      </div>
      <GalleryManager items={items} />
    </div>
  );
}
