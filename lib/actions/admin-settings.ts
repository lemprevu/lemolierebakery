"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { SETTING_KEYS, type SettingKey } from "@/lib/settings";

export async function updateSettings(data: Partial<Record<SettingKey, string>>) {
  await requireAdmin();

  const entries = Object.entries(data).filter(([key]) =>
    (SETTING_KEYS as readonly string[]).includes(key)
  ) as [SettingKey, string][];

  await Promise.all(
    entries.map(([key, value]) =>
      prisma.siteSetting.upsert({
        where: { key },
        update: { value },
        create: { key, value },
      })
    )
  );

  revalidatePath("/", "layout");
  revalidatePath("/admin/settings");
}
