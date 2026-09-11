import type { MetadataRoute } from "next";
import { services } from "@/lib/content";
import { siteUrl } from "./layout";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/",
    "/viografiko",
    "/ypiresies",
    "/grafeia",
    "/epikoinonia",
    ...services.map((service) => `/ypiresies/${service.slug}`),
  ];

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "/" ? 1 : 0.7,
  }));
}
