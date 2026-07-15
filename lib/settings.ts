import { prisma } from "./db";

export const SETTING_KEYS = [
  "address_line",
  "phone",
  "hours",
  "instagram_url",
  "facebook_url",
  "hero_phrase",
] as const;

export type SettingKey = (typeof SETTING_KEYS)[number];

// Only facts confirmed from real Le Molière material are defaulted here —
// address/phone stay empty until an admin fills them in via /admin/settings.
export const defaultSettings: Record<SettingKey, string> = {
  address_line: "",
  phone: "",
  hours: "Monday – Saturday · 7:30 AM – 3:00 PM",
  instagram_url: "https://instagram.com/lemolierecafebakery",
  facebook_url: "",
  hero_phrase: "La France est parfois plus proche qu'on ne le pense.",
};

export async function getSettings(): Promise<Record<SettingKey, string>> {
  const rows = await prisma.siteSetting.findMany();
  const overrides = Object.fromEntries(rows.map((r) => [r.key, r.value]));
  return { ...defaultSettings, ...overrides } as Record<SettingKey, string>;
}
