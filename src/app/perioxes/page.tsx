import Link from "next/link";
import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { areas, directionFromOffice, directionsUrl, distanceText } from "@/lib/areas";
import { offices } from "@/lib/content";
import { abs, ids, officeMeta, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Διαιτολόγος κοντά σας: Λάρισα, Τύρναβος & γύρω περιοχές",
  description:
    "Ποιο διαιτολογικό γραφείο σας εξυπηρετεί: Λάρισα ή Τύρναβος. Αποστάσεις από Γιάννουλη, Τερψιθέα, Φαλάνη, Νίκαια, Πλατύκαμπο, Αμπελώνα, Δένδρα και Δαμάσι.",
  path: "/perioxes/",
});

const nearbyTowns = areas.filter((a) => !a.isOffice);

export default function AreasPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Περιοχές που εξυπηρετούν τα γραφεία",
          url: abs("/perioxes/"),
          inLanguage: "el",
          about: { "@id": ids.person },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: nearbyTowns.map((a, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: a.name,
              url: `${abs("/perioxes/")}#${a.slug}`,
            })),
          },
        }}
      />
      <PageHeader
        crumbs={[{ name: "Περιοχές", path: "/perioxes/" }]}
        eyebrow="Περιοχές"
        title="Ποιο γραφείο σας εξυπηρετεί"
        lead="Δύο γραφεία, στη Λάρισα και στον Τύρναβο. Για κάθε κοντινή περιοχή, το πιο κοντινό γραφείο και η απόσταση σε ευθεία από το κέντρο της."
      />

      {offices.map((office) => {
        const m = officeMeta[office.city];
        const towns = nearbyTowns.filter((a) => a.office === office.city);
        return (
          <section key={office.city} className="border-b border-line/60 bg-paper py-20 lg:py-24">
            <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink md:text-3xl">
                Κοντά στο γραφείο {office.city === "Λάρισα" ? "της Λάρισας" : "του Τυρνάβου"}
              </h2>
              <p className="mt-4 max-w-[62ch] font-body text-[16px] leading-relaxed text-muted">
                {office.address}, {office.city} · τηλ.{" "}
                <a href={`tel:+30${office.phone}`} className="text-ink hover:text-accent">
                  {office.phonePretty}
                </a>{" "}
                ·{" "}
                <Link href={m.page} className="text-accent underline-offset-4 hover:underline">
                  Διαιτολόγος {office.city}
                </Link>
              </p>

              <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {towns.map((a) => (
                  <article
                    key={a.slug}
                    id={a.slug}
                    className="scroll-mt-28 rounded-[24px] border border-line bg-card p-6 shadow-panel"
                  >
                    <h3 className="font-display text-lg font-bold tracking-tight text-ink">
                      Διαιτολόγος κοντά σ{a.acc}
                    </h3>
                    <p className="mt-3 font-body text-[15px] leading-relaxed text-muted">
                      {a.name} ({a.municipality}): το γραφείο {office.city === "Λάρισα" ? "της Λάρισας" : "του Τυρνάβου"} είναι{" "}
                      {distanceText(a)} σε ευθεία, με την περιοχή να βρίσκεται {directionFromOffice(a)} του γραφείου.
                    </p>
                    <a
                      href={directionsUrl(`${a.name}, Λάρισα`, `${office.mapQuery}`)}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 inline-flex min-h-11 items-center rounded-full border border-line px-4 font-display text-[13.5px] font-semibold text-ink transition-colors hover:border-accent/60"
                    >
                      Διαδρομή από {a.acc}
                    </a>
                  </article>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <CtaBand />
    </>
  );
}
