export const dynamic = "force-static";
import type { MetadataRoute } from "next";

const BASE_URL = "https://sheeshamfurns.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: BASE_URL, lastModified: new Date(), priority: 1.0 },
    { url: `${BASE_URL}/shop`, lastModified: new Date(), priority: 0.9 },
    { url: `${BASE_URL}/about`, lastModified: new Date(), priority: 0.6 },
    { url: `${BASE_URL}/contact`, lastModified: new Date(), priority: 0.6 },
    { url: `${BASE_URL}/custom-design`, lastModified: new Date(), priority: 0.8 },
    { url: `${BASE_URL}/blog`, lastModified: new Date(), priority: 0.7 },
  ];
}