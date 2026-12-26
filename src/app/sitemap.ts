import type { MetadataRoute } from "next";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "uslugi/", "ceny/", "kalkulyator/", "dizainy/", "konstruktor/", "portfolio/", "kontakty/", "zakaz/"];
  return [
    ...pages.map((p) => ({ url: `${site.url}/${p}`, changeFrequency: "weekly" as const, priority: p ? 0.8 : 1 })),
    ...services.map((s) => ({ url: `${site.url}/uslugi/${s.slug}/`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
