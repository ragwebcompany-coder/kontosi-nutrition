import { JsonLd } from "@/components/JsonLd";
import type { Faq } from "@/lib/faq";
import { faqLd } from "@/lib/seo";

/**
 * Questions shown open in the HTML (no JS needed to read them) and the same
 * text in FAQPage JSON-LD.
 */
export function FaqList({
  items,
  path,
  heading = "Συχνές ερωτήσεις",
  tone = "paper-2",
}: {
  items: Faq[];
  path: string;
  heading?: string;
  tone?: "paper" | "paper-2";
}) {
  if (!items.length) return null;
  return (
    <section className={`border-t border-line/60 py-20 lg:py-24 ${tone === "paper" ? "bg-paper" : "bg-paper-2"}`}>
      <JsonLd data={faqLd(path, items)} />
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink md:text-3xl">
          {heading}
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-x-16 md:grid-cols-2">
          {items.map((f) => (
            <article key={f.q} className="border-t border-line py-7">
              <h3 className="font-display text-lg font-bold leading-snug tracking-tight text-ink">
                {f.q}
              </h3>
              <p className="mt-3 max-w-[62ch] font-body text-[15.5px] leading-relaxed text-muted">
                {f.a}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
