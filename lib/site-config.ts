// Fallback values shown until an admin fills in the real ones via /admin/settings
// (backed by the SiteSetting table). Only facts confirmed from real Le Molière
// material are hardcoded here — nothing about a real address or phone is guessed.

export const siteConfig = {
  name: "Le Molière French Café & Bakery",
  city: "Palm Beach Gardens, FL",
  addressLine: null as string | null, // confirmed street address pending — set via admin settings
  phone: null as string | null, // confirmed phone number pending — set via admin settings
  hours: "Monday – Saturday · 7:30 AM – 3:00 PM",
  instagramHandle: "lemolierecafebakery",
  instagramUrl: "https://instagram.com/lemolierecafebakery",
  facebookUrl: null as string | null,
};
