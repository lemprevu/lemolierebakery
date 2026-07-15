import { getSettings } from "@/lib/settings";
import { siteConfig } from "@/lib/site-config";

export default async function LocalBusinessJsonLd() {
  const settings = await getSettings();

  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Bakery",
    name: siteConfig.name,
    description:
      "French pâtisserie, trompe-l'œil creations, baguette sandwiches and custom cakes in Palm Beach Gardens, FL.",
    url: "https://lemolierefrenchcafe.com",
    servesCuisine: "French",
    priceRange: "$$",
    sameAs: [settings.instagram_url, settings.facebook_url].filter(Boolean),
  };

  if (settings.address_line) {
    data.address = {
      "@type": "PostalAddress",
      streetAddress: settings.address_line,
      addressLocality: "Palm Beach Gardens",
      addressRegion: "FL",
      addressCountry: "US",
    };
  }

  if (settings.phone) {
    data.telephone = settings.phone;
  }

  if (settings.hours) {
    data.openingHours = settings.hours;
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
