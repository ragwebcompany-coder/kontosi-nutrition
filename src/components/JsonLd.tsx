import { ld } from "@/lib/seo";

/** One JSON-LD block per call, rendered in the HTML so non-JS crawlers see it. */
export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld(data) }} />;
}
