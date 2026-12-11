import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { CtaBand } from "@/components/CtaBand";
import { PageHeader } from "@/components/PageHeader";
import { ProcessSteps } from "@/components/ProcessSteps";
import { Reveal } from "@/components/Reveal";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { articles } from "@/lib/articles";
import { offices, services } from "@/lib/content";
import { serviceFaq } from "@/lib/faq";
import { abs, ids, pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return pageMeta({
    title: service.seoTitle,
    description: service.seoDescription,
    path: `/ypiresies/${service.slug}/`,
    image: service.photo && { url: service.photo.src, alt: service.photo.alt },
  });
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const others = services.filter((s) => s.slug !== service.slug);
  const path = `/ypiresies/${service.slug}/`;
  const faq = serviceFaq[service.slug] ?? [];
  const related = articles.filter((a) =>
    (service.articleCategories as string[]).includes(a.category),
  );

  const pageLd = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": abs(path),
    url: abs(path),
    name: service.title,
    description: service.seoDescription,
    inLanguage: "el",
    author: { "@id": ids.person },
    reviewedBy: { "@id": ids.person },
    about: service.items.map((item) => ({ "@type": "MedicalTherapy", name: item.name })),
    provider: offices.map((o) => ({ "@id": ids.office(o.city === "Λάρισα" ? "larisa" : "tyrnavos") })),
    ...(service.photo ? { primaryImageOfPage: abs(service.photo.src) } : {}),
    hasPart: [
      "Τι περιλαμβάνει",
      "Πώς δουλεύουμε στη συνεδρία",
      ...(related.length ? ["Σχετικά άρθρα"] : []),
      ...(faq.length ? ["Συχνές ερωτήσεις"] : []),
    ].map((name, i) => ({ "@type": "WebPageElement", name, position: i + 1 })),
  };

  return (
    <>
      <JsonLd data={pageLd} />
      <PageHeader
        crumbs={[
          { name: "Υπηρεσίες", path: "/ypiresies/" },
          { name: service.shortTitle, path },
        ]}
        eyebrow="Υπηρεσίες · Λάρισα & Τύρναβος"
        title={service.title}
        lead={service.lead}
      />

      <section className="bg-paper py-20 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_minmax(0,34rem)] lg:gap-20">
            <Reveal>
              <p className="max-w-[52ch] font-body text-[17px] leading-relaxed text-ink md:text-[18px]">
                {service.intro}
              </p>
            </Reveal>

            {service.photo && (
              <Reveal delay={0.08}>
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[24px]">
                  <Image
                    src={service.photo.src}
                    alt={service.photo.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
            )}
          </div>

          <h2 className="mt-20 font-display text-2xl font-extrabold tracking-tight text-ink md:text-3xl">
            Τι περιλαμβάνει
          </h2>

          <div className="mt-10 flex flex-col">
            {service.items.map((item, i) => (
              <Reveal key={item.name} delay={i * 0.05}>
                <article className="grid grid-cols-1 gap-3 border-t border-line py-7 md:grid-cols-[minmax(0,22rem)_1fr] md:gap-12">
                  <h3 className="font-display text-lg font-bold tracking-tight text-accent md:text-xl">
                    {item.name}
                  </h3>
                  <p className="max-w-[62ch] font-body text-[15.5px] leading-relaxed text-muted md:text-[16.5px]">
                    {item.detail}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ProcessSteps heading="Πώς δουλεύουμε στη συνεδρία" />

      {related.length > 0 && (
        <section className="border-t border-line/60 bg-paper py-20 lg:py-24">
          <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink md:text-3xl">
              Σχετικά άρθρα
            </h2>
            <ul className="mt-8 grid grid-cols-1 gap-x-12 md:grid-cols-2">
              {related.map((a) => (
                <li key={a.slug} className="border-t border-line">
                  <Link
                    href={`/arthra/${a.slug}`}
                    className="flex min-h-14 items-center justify-between gap-4 py-4 font-body text-[16px] text-ink transition-colors hover:text-accent"
                  >
                    {a.title}
                    <ArrowUpRight size={16} className="shrink-0 text-accent" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <FaqList items={faq} path={path} />

      <section className="border-t border-line/60 bg-paper-2 py-20 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
          <h2 className="font-display text-xl font-bold tracking-tight text-ink md:text-2xl">
            Άλλοι τομείς
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {others.map((other, i) => (
              <Reveal key={other.slug} delay={i * 0.06}>
                <Link
                  href={`/ypiresies/${other.slug}`}
                  className="flex h-full items-start justify-between gap-4 rounded-[24px] border border-line p-6 transition-colors hover:border-accent/50"
                >
                  <span className="font-display text-[15.5px] font-semibold leading-snug text-ink">
                    {other.title}
                  </span>
                  <ArrowUpRight size={18} className="mt-0.5 shrink-0 text-accent" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

export const dynamicParams = false;
