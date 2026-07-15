import type { MetadataRoute } from "next";

const BASE_URL = "https://lemolierefrenchcafe.com";

const ROUTES = [
  "",
  "/la-maison",
  "/patisserie",
  "/trompe-loeil",
  "/le-savory",
  "/le-petit-marche",
  "/events",
  "/custom-cakes",
  "/creations",
  "/visit-us",
  "/request",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
