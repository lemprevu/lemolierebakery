"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { validateImageFiles, storeGalleryImage, deleteGalleryImage } from "@/lib/uploads";

const GALLERY_CATEGORIES = ["PATISSERIE", "TROMPE_LOEIL", "CUSTOM_CAKE", "EVENT", "SAVORY"] as const;

export async function addGalleryItem(formData: FormData) {
  await requireAdmin();

  const title = formData.get("title")?.toString().trim();
  const description = formData.get("description")?.toString().trim() || null;
  const category = formData.get("category")?.toString();
  const file = formData.get("image");

  if (!title) throw new Error("Title is required");
  if (!category || !(GALLERY_CATEGORIES as readonly string[]).includes(category)) {
    throw new Error("A valid category is required");
  }
  if (!(file instanceof File) || file.size === 0) {
    throw new Error("A photograph is required");
  }

  const imageError = validateImageFiles([file]);
  if (imageError) throw new Error(imageError);

  const imageUrl = await storeGalleryImage(file);
  const count = await prisma.galleryItem.count();

  await prisma.galleryItem.create({
    data: {
      title,
      description,
      category: category as (typeof GALLERY_CATEGORIES)[number],
      imageUrl,
      sortOrder: count,
    },
  });

  revalidatePath("/admin/gallery");
  revalidatePath("/creations");
}

export async function toggleGalleryVisibility(id: string, visible: boolean) {
  await requireAdmin();
  await prisma.galleryItem.update({ where: { id }, data: { visible } });
  revalidatePath("/admin/gallery");
  revalidatePath("/creations");
}

export async function deleteGalleryItem(id: string) {
  await requireAdmin();
  const item = await prisma.galleryItem.delete({ where: { id } });
  await deleteGalleryImage(item.imageUrl);
  revalidatePath("/admin/gallery");
  revalidatePath("/creations");
}
