import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { CtaBand } from "@/components/CtaBand";
import { PageHeader } from "@/components/PageHeader";
import { articles, categoryLabel, type Block, type RichText } from "@/lib/articles";
import { practice, services } from "@/lib/content";
import { abs, clip, ids, pageMeta } from "@/lib/seo";
import imageSizes from "@/lib/article-image-sizes.json";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) return {};
  return pageMeta({
    title: article.title,
    description: article.excerpt,
    path: `/arthra/${article.slug}/`,
    type: "article",
    image: articleImage(article),
  });
}

/** First picture in the text, if any, for the share card and the schema. */
function articleImage(article: (typeof articles)[number]) {
  const img = article.body.find((b) => b.type === "img");
  if (!img || img.type !== "img") return undefined;
  const size = (imageSizes as Record<string, number[]>)[img.src];
  return { url: `/arthra/${img.src}`, width: size?.[0], height: size?.[1], alt: img.alt ?? article.title };
}

function Rich({ content }: { content: RichText }) {
  if (typeof content === "string") return <>{content}</>;
  return (
    <>
      {content.map((part, i) =>
        typeof part === "string" ? (
          <span key={i}>{part}</span>
        ) : (
          <strong key={i} className="font-semibold text-ink">
            {part.t}
          </strong>
        ),
      )}
    </>
  );
}

function BlockView({ block, title }: { block: Block; title: string }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 className="mt-12 font-display text-[1.45rem] font-extrabold leading-snug tracking-tight text-ink md:text-[1.7rem]">
          {block.text}
        </h2>
      );
    case "p":
      return (
        <p className="mt-5 font-body text-[16.5px] leading-[1.75] text-ink/85 md:text-[17.5px]">
          <Rich content={block.content} />
        </p>
      );
    case "ul":
      return (
        <ul className="mt-5 flex flex-col gap-2.5 pl-1">
          {block.items.map((item, i) => (
            <li
              key={i}
              className="relative pl-6 font-body text-[16.5px] leading-[1.7] text-ink/85 before:absolute before:left-0 before:top-[0.72em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-accent md:text-[17.5px]"
            >
              <Rich content={item} />
            </li>
          ))}
        </ul>
      );
    case "link":
      return (
        <p className="mt-5">
          <Link
            href={block.href}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-mint px-5 font-display text-[14.5px] font-bold text-accent transition-colors hover:text-ink"
          >
            {block.text}
            <ArrowUpRight size={15} weight="bold" />
          </Link>
        </p>
      );
    case "img": {
      const size = (imageSizes as Record<string, number[]>)[block.src];
      return (
        <figure className="mt-8">
          <div className="overflow-hidden rounded-[24px] border border-line/70 bg-card p-3 shadow-panel">
            <Image
              src={`/arthra/${block.src}`}
              alt={block.alt ?? `Πίνακας από το άρθρο «${title}»`}
              width={size?.[0] ?? 1200}
              height={size?.[1] ?? 800}
              sizes="(max-width: 768px) 100vw, 720px"
              className="h-auto w-full"
            />
          </div>
          {block.caption && (
            <figcaption className="mt-3 font-body text-[13.5px] leading-relaxed text-muted">
              {block.caption}
            </figcaption>
          )}
        </figure>
      );
    }
    case "table": {
      const narrow = (block.head ?? block.rows[0]).length <= 2;
      return (
        <div
          className={`mt-8 overflow-x-auto rounded-[24px] border border-line/70 bg-card shadow-panel ${
            narrow ? "max-w-[420px]" : ""
          }`}
        >
          <table
            className={`w-full border-collapse text-left font-body text-[15px] ${
              narrow ? "" : "min-w-[520px]"
            }`}
          >
            {block.head && (
              <thead>
                <tr className="bg-mint">
                  {block.head.map((cell, i) => (
                    <th
                      key={i}
                      scope="col"
                      className="px-5 py-3.5 align-bottom font-display text-[14px] font-bold text-ink"
                    >
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className={`align-top ${r || block.head ? "border-t border-line/70" : ""}`}>
                  {row.map((cell, i) =>
                    i === 0 && block.rowHeaders ? (
                      <th
                        key={i}
                        scope="row"
                        className="px-5 py-4 font-display text-[14px] font-bold text-accent"
                      >
                        {cell}
                      </th>
                    ) : (
                      <td
                        key={i}
                        className="whitespace-pre-line px-5 py-4 leading-relaxed text-ink/85"
                      >
                        {cell}
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
  }
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();

  // co-authored texts carry their own byline line in the body
  const hasByline = article.body.some(
    (b) => b.type === "p" && typeof b.content === "string" && b.content.startsWith("Το άρθρο γράφτηκε από"),
  );

  const related = articles
    .filter((a) => a.slug !== article.slug && a.category === article.category)
    .slice(0, 3);

  const service = services.find((s) => s.articleCategories.includes(article.category));
  const image = articleImage(article);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title.slice(0, 110),
    description: clip(article.excerpt, 300),
    inLanguage: "el",
    url: abs(`/arthra/${article.slug}/`),
    mainEntityOfPage: abs(`/arthra/${article.slug}/`),
    articleSection: categoryLabel(article.category),
    author: { "@id": ids.person },
    publisher: { "@id": ids.person },
    image: abs(image?.url ?? "/og.jpg"),
    ...(article.references.length ? { citation: article.references.slice(0, 20) } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <PageHeader
        crumbs={[
          { name: "Άρθρα", path: "/arthra/" },
          { name: article.title, path: `/arthra/${article.slug}/` },
        ]}
        eyebrow={`${categoryLabel(article.category)} · ${article.minutes}′ ανάγνωση`}
        title={article.title}
      />

      <article className="bg-paper py-16 lg:py-24">
        <div className="mx-auto max-w-[760px] px-5">
          <Link
            href="/arthra"
            className="inline-flex min-h-11 items-center gap-2 font-body text-[14.5px] text-muted transition-colors hover:text-accent"
          >
            <ArrowLeft size={15} weight="bold" />
            Όλα τα άρθρα
          </Link>

          <div className="mt-4">
            {article.body.map((block, i) => (
              <BlockView key={i} block={block} title={article.title} />
            ))}
          </div>

          <p className="mt-12 border-t border-line pt-6 font-body text-[14.5px] leading-relaxed text-muted">
            Το κείμενο είναι ενημερωτικό και δεν αντικαθιστά την εξατομικευμένη
            διατροφική ή ιατρική συμβουλή.
            {!hasByline && (
              <>
                {" "}Συγγραφή:{" "}
                <Link href="/viografiko" className="text-ink underline-offset-4 hover:underline">
                  {practice.name}
                </Link>
                , {practice.role}, MSc Νεφρολογική Φροντίδα.
              </>
            )}
          </p>

          {service && (
            <p className="mt-6 font-body text-[15px] leading-relaxed text-muted">
              Σχετική υπηρεσία:{" "}
              <Link
                href={`/ypiresies/${service.slug}`}
                className="font-semibold text-accent underline-offset-4 hover:underline"
              >
                {service.title}
              </Link>
              , στα γραφεία Λάρισας και Τυρνάβου.
            </p>
          )}

          {article.references.length > 0 && (
            <details className="group mt-8 rounded-[24px] border border-line/70 bg-paper-2 px-6 py-2">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between font-display text-[15px] font-bold text-ink">
                Βιβλιογραφία ({article.references.length})
                <span className="text-accent transition-transform group-open:rotate-45">+</span>
              </summary>
              <ol className="list-decimal pb-5 pl-5 pt-2 font-body text-[13.5px] leading-relaxed text-muted marker:text-accent">
                {article.references.map((ref, i) => (
                  <li key={i} className="mt-2 break-words pl-1">
                    {ref}
                  </li>
                ))}
              </ol>
            </details>
          )}
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-t border-line/60 bg-paper-2 py-16 lg:py-20">
          <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink">
              Διαβάστε επίσης
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {related.map((a) => (
                <Link
                  key={a.slug}
                  href={`/arthra/${a.slug}`}
                  className="group flex flex-col rounded-[24px] border border-line/70 bg-card p-6 shadow-panel transition-transform hover:-translate-y-0.5"
                >
                  <h3 className="font-display text-lg font-bold leading-snug tracking-tight text-ink group-hover:text-accent">
                    {a.title}
                  </h3>
                  <p className="mt-2 font-body text-[14px] text-muted">{a.minutes}′ ανάγνωση</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}

export const dynamicParams = false;
