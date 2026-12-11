import type { MetadataRoute } from "next";
import { areas } from "@/lib/areas";
import { articles } from "@/lib/articles";
import { offices, services } from "@/lib/content";
import { abs } from "@/lib/seo";

/**
 * lastmod is the date the content last changed, not the build date: Google
 * stops trusting a sitemap whose dates move on every deploy. Bump SITE_UPDATED
 * when the text of the site changes.
 */
const SITE_UPDATED = new Date("2026-12-11");

export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (path: string, priority: number, images: string[] = []) => ({
    url: abs(path),
    lastModified: SITE_UPDATED,
    changeFrequency: "monthly" as const,
    priority,
    ...(images.length ? { images: images.map(abs) } : {}),
  });

  return [
    entry("/", 1, ["/og.jpg"]),
    ...areas
      .filter((a) => a.isOffice)
      .map((a) => entry(`/${a.slug}/`, 0.9, [offices.find((o) => o.city === a.office)!.photo.src])),
    ...services.map((s) => entry(`/ypiresies/${s.slug}/`, 0.8, s.photo ? [s.photo.src] : [])),
    entry("/ypiresies/", 0.7),
    entry("/viografiko/", 0.7, ["/photos/portrait-consultation.jpg"]),
    entry("/grafeia/", 0.7, offices.map((o) => o.photo.src)),
    entry("/perioxes/", 0.6),
    entry("/epikoinonia/", 0.6),
    entry("/arthra/", 0.6),
    ...articles.map((a) => entry(`/arthra/${a.slug}/`, 0.5)),
  ];
}

export const dynamic = "force-static";
