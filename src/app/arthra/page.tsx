import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { CtaBand } from "@/components/CtaBand";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { articles, categories } from "@/lib/articles";
import { JsonLd } from "@/components/JsonLd";
import { abs, ids, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Άρθρα διατροφής και συνταγές",
  description:
    "Άρθρα διαιτολόγου για τη χρόνια νεφρική νόσο, τον διαβήτη, την υπέρταση, το βάρος, τη διατροφή παιδιών και εφήβων, και θρεπτικές συνταγές.",
  path: "/arthra/",
});

export default function ArticlesPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Άρθρα και συνταγές",
          url: abs("/arthra/"),
          inLanguage: "el",
          author: { "@id": ids.person },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: articles.map((a, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: a.title,
              url: abs(`/arthra/${a.slug}/`),
            })),
          },
        }}
      />
      <PageHeader
        crumbs={[{ name: "Άρθρα", path: "/arthra/" }]}
        eyebrow="Άρθρα"
        title="Άρθρα και συνταγές"
        lead="Κείμενα για τη διατροφή στη νεφρική νόσο και σε άλλα χρόνια νοσήματα, για το βάρος, για παιδιά και εφήβους, για τρόφιμα που αξίζει να γνωρίζουμε καλύτερα, και απλές, θρεπτικές συνταγές."
      />

      <section className="bg-paper py-20 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
          <nav aria-label="Κατηγορίες" className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <a
                key={c.id}
                href={`#${c.id}`}
                className="inline-flex min-h-11 items-center rounded-full border border-line bg-card px-5 font-body text-[14.5px] text-ink transition-colors hover:border-accent/50 hover:text-accent"
              >
                {c.label}
              </a>
            ))}
          </nav>

          {categories.map((c) => {
            const list = articles.filter((a) => a.category === c.id);
            if (!list.length) return null;
            return (
              <div key={c.id} id={c.id} className="mt-16 scroll-mt-28 lg:mt-20">
                <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink md:text-3xl">
                  {c.label}
                </h2>
                <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {list.map((a, i) => (
                    <Reveal key={a.slug} delay={i * 0.04}>
                      <Link
                        href={`/arthra/${a.slug}`}
                        className="group flex h-full flex-col rounded-[24px] border border-line/70 bg-card p-7 shadow-panel transition-transform hover:-translate-y-0.5"
                      >
                        <p className="font-body text-[12.5px] uppercase tracking-[0.18em] text-accent">
                          {c.label} · {a.minutes}′ ανάγνωση
                        </p>
                        <h3 className="mt-4 font-display text-xl font-bold leading-snug tracking-tight text-ink">
                          {a.title}
                        </h3>
                        <p className="mt-3 flex-1 font-body text-[15px] leading-relaxed text-muted">
                          {a.excerpt}
                        </p>
                        <span className="mt-6 inline-flex items-center gap-1.5 font-display text-[14px] font-bold text-ink transition-colors group-hover:text-accent">
                          Διαβάστε το
                          <ArrowUpRight size={15} weight="bold" />
                        </span>
                      </Link>
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
