import type { MetadataRoute } from "next";
import { articles } from "@/lib/articles";
import { services } from "@/lib/content";
import { siteUrl } from "./layout";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/",
    "/viografiko",
    "/ypiresies",
    "/grafeia",
    "/epikoinonia",
    "/arthra",
    ...services.map((service) => `/ypiresies/${service.slug}`),
    ...articles.map((article) => `/arthra/${article.slug}`),
  ];

  return routes.map((route) => ({
    url: `${siteUrl}${route === "/" ? "/" : `${route}/`}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "/" ? 1 : 0.7,
  }));
}

export const dynamic = "force-static";
