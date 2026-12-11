import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowUpRight, MapPin, NavigationArrow, Phone } from "@phosphor-icons/react/dist/ssr";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { TyrnavosSpace } from "@/components/TyrnavosSpace";
import { areas, directionFromOffice, distanceText, se, spread } from "@/lib/areas";
import { offices, practice, services } from "@/lib/content";
import { localFaqPool, type Faq } from "@/lib/faq";
import { abs, ids, mapsUrl, officeMeta, pageMeta } from "@/lib/seo";

/**
 * «Διαιτολόγος Λάρισα» and «Διαιτολόγος Τύρναβος»: one page per real office.
 * Nearby towns without an office are listed honestly, with distance, on
 * /perioxes/ instead of getting thin pages of their own.
 */
const officeAreas = areas.filter((a) => a.isOffice);
const faqPick = spread(localFaqPool.length, 4, officeAreas.length);

const copy: Record<string, { title: string; description: string; intro: string }> = {
  "diaitologos-larisa": {
    title: "Διαιτολόγος Λάρισα: Μαριαλένα Κοντόση, MSc",
    description:
      "Διαιτολόγος - Διατροφολόγος στη Λάρισα, Κύπρου 81 & Αλ. Παπαναστασίου 52. Νεφρική νόσος, αιμοκάθαρση, διαβήτης, απώλεια βάρους, λιπομέτρηση. Τηλ. 2410 252288.",
    intro:
      "Το γραφείο της Λάρισας βρίσκεται στο κέντρο της πόλης, στη γωνία Κύπρου και Αλεξάνδρου Παπαναστασίου, στον 3ο όροφο. Λειτουργεί τέσσερις μέρες την εβδομάδα, με πρωινές ώρες και απογευματινές την Τετάρτη και την Παρασκευή.",
  },
  "diaitologos-tyrnavos": {
    title: "Διαιτολόγος Τύρναβος: Μαριαλένα Κοντόση, MSc",
    description:
      "Διαιτολόγος - Διατροφολόγος στον Τύρναβο, Ελευθερίας 17. Νεφρική νόσος, διαβήτης, απώλεια βάρους, λιπομέτρηση Tanita. Δευτέρα απόγευμα και Πέμπτη πρωί. Τηλ. 24920 22013.",
    intro:
      "Το γραφείο του Τυρνάβου βρίσκεται στην Ελευθερίας 17, με τον εξοπλισμό μέτρησης (λιπομετρητή Tanita και αναστημόμετρο) στον ίδιο χώρο και γωνιά αναμονής για όποιον σας συνοδεύει. Λειτουργεί Δευτέρα απόγευμα και Πέμπτη πρωί.",
  },
};

export function generateStaticParams() {
  return officeAreas.map((a) => ({ area: a.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ area: string }>;
}): Promise<Metadata> {
  const { area: slug } = await params;
  const area = officeAreas.find((a) => a.slug === slug);
  if (!area) return {};
  const office = offices.find((o) => o.city === area.office)!;
  return pageMeta({
    title: copy[slug].title,
    description: copy[slug].description,
    path: `/${slug}/`,
    image: { url: office.photo.src, alt: office.photo.alt },
  });
}

export default async function AreaPage({ params }: { params: Promise<{ area: string }> }) {
  const { area: slug } = await params;
  const index = officeAreas.findIndex((a) => a.slug === slug);
  if (index < 0) notFound();
  const area = officeAreas[index];
  const office = offices.find((o) => o.city === area.office)!;
  const meta = officeMeta[office.city];
  const path = `/${slug}/`;
  const other = offices.find((o) => o.city !== office.city)!;
  const otherPage = officeMeta[other.city].page;
  const served = areas.filter((a) => !a.isOffice && a.office === office.city);

  const faq: Faq[] = [
    {
      q: `Πού βρίσκεται το γραφείο διαιτολόγου ${se(area.acc)};`,
      a: `${se(area.acc).replace(/^σ/, "Σ")}, ${office.address}. Τηλέφωνο γραφείου ${office.phonePretty}, κινητό ${practice.mobilePretty}.`,
    },
    {
      q: `Ποιες μέρες λειτουργεί το γραφείο ${se(area.acc)};`,
      a: `${office.hours.join("; ")}. Το ραντεβού κλείνεται τηλεφωνικά στο ${office.phonePretty} ή στο ${practice.mobilePretty}.`,
    },
    ...faqPick[index].map((i) => localFaqPool[i]),
  ];

  const pageLd = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": abs(path),
    url: abs(path),
    name: `Διαιτολόγος ${se(area.acc)}`,
    inLanguage: "el",
    about: { "@id": ids.office(meta.slug) },
    mainEntity: { "@id": ids.office(meta.slug) },
    author: { "@id": ids.person },
    primaryImageOfPage: abs(office.photo.src),
    spatialCoverage: {
      "@type": "Place",
      name: area.name,
      geo: { "@type": "GeoCoordinates", latitude: area.lat, longitude: area.lng },
    },
  };

  return (
    <>
      <JsonLd data={pageLd} />
      <PageHeader
        crumbs={[
          { name: "Γραφεία", path: "/grafeia/" },
          { name: `Διαιτολόγος ${area.name}`, path },
        ]}
        eyebrow={`Διαιτολογικό γραφείο · ${office.address}`}
        title={`Διαιτολόγος ${se(area.acc)}`}
        lead={`${practice.name}, ${practice.role} με μεταπτυχιακό (MSc) στη Νεφρολογική Φροντίδα. Γραφείο ${se(area.acc)}, ${office.address}. ${office.hours.join(" · ")}.`}
      />

      <section className="bg-paper py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-start gap-12 px-5 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20 lg:px-10">
          <div>
            <div className="flex flex-wrap gap-3">
              <a
                href={`tel:+30${office.phone}`}
                className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 font-display text-[15px] font-bold whitespace-nowrap text-ink shadow-cta"
              >
                <Phone size={18} weight="bold" />
                {office.phonePretty}
              </a>
              <a
                href={mapsUrl(office.mapQuery)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 font-display text-[14.5px] font-semibold whitespace-nowrap text-ink transition-colors hover:border-accent/60"
              >
                <NavigationArrow size={17} />
                Οδηγίες στον χάρτη
              </a>
            </div>

            <h2 className="mt-14 font-display text-2xl font-extrabold tracking-tight text-ink md:text-3xl">
              Το γραφείο
            </h2>
            <p className="mt-5 max-w-[62ch] font-body text-[16.5px] leading-relaxed text-muted">
              {copy[slug].intro}
            </p>
            <p className="mt-4 max-w-[62ch] font-body text-[16.5px] leading-relaxed text-muted">
              Η {practice.name} είναι πτυχιούχος Διατροφής & Διαιτολογίας με μεταπτυχιακό στη
              Νεφρολογική Φροντίδα. Στο γραφείο {office.city === "Λάρισα" ? "της Λάρισας" : "του Τυρνάβου"} αναλαμβάνει
              διατροφή για χρόνια νεφρική νόσο και αιμοκάθαρση, διαβήτη, υπέρταση και χοληστερίνη,
              απώλεια βάρους με λιπομέτρηση, εγκυμοσύνη, θηλασμό και τρίτη ηλικία. Δεύτερο γραφείο
              λειτουργεί {other.city === "Λάρισα" ? "στη Λάρισα" : "στον Τύρναβο"} (
              <Link href={otherPage} className="text-accent underline-offset-4 hover:underline">
                {other.address}
              </Link>
              ), για όσους τους βολεύει περισσότερο.
            </p>

            <h2 className="mt-14 font-display text-2xl font-extrabold tracking-tight text-ink md:text-3xl">
              Μέρες λειτουργίας
            </h2>
            <ul className="mt-5 flex flex-col gap-2 font-body text-[16px] text-ink/85">
              {office.hours.map((h) => (
                <li key={h} className="border-t border-line pt-2">
                  {h}
                </li>
              ))}
            </ul>
            <p className="mt-4 flex items-start gap-2 font-body text-[15px] text-muted">
              <MapPin size={18} className="mt-0.5 shrink-0 text-accent" />
              {office.address}, {meta.postalCode} {office.city}
            </p>
          </div>

          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[24px] shadow-panel ring-1 ring-line">
            <Image
              src={office.photo.src}
              alt={office.photo.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 40vw"
              style={{ objectPosition: office.photo.objectPosition }}
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {office.city === "Τύρναβος" && <TyrnavosSpace />}

      <section className="border-t border-line/60 bg-paper-2 py-20 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink md:text-3xl">
            Τι αναλαμβάνω {se(area.acc)}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/ypiresies/${s.slug}`}
                className="group flex h-full flex-col rounded-[24px] border border-line bg-card p-6 shadow-panel transition-colors hover:border-accent/50"
              >
                <span className="flex items-start justify-between gap-4 font-display text-[16.5px] font-bold leading-snug text-ink">
                  {s.title}
                  <ArrowUpRight size={18} className="mt-0.5 shrink-0 text-accent" />
                </span>
                <span className="mt-3 font-body text-[14.5px] leading-relaxed text-muted">
                  {s.lead}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {served.length > 0 && (
        <section className="border-t border-line/60 bg-paper py-20 lg:py-24">
          <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink md:text-3xl">
              Από τις γύρω περιοχές
            </h2>
            <p className="mt-4 max-w-[62ch] font-body text-[16px] leading-relaxed text-muted">
              Το γραφείο {office.city === "Λάρισα" ? "της Λάρισας" : "του Τυρνάβου"} είναι το πιο κοντινό για όσους
              έρχονται από {served.map((a) => a.acc).join(", ").replace(/, ([^,]*)$/, " και $1")}.
              Οι αποστάσεις είναι σε ευθεία, από το κέντρο κάθε περιοχής.
            </p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {served.map((a) => (
                <li key={a.slug}>
                  <Link
                    href={`/perioxes#${a.slug}`}
                    className="inline-flex min-h-11 items-center rounded-full border border-line px-4 font-body text-[14.5px] text-ink transition-colors hover:border-accent/60"
                  >
                    {a.name} · {distanceText(a)} {directionFromOffice(a)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <FaqList items={faq} path={path} />
      <CtaBand
        title={`Ραντεβού ${se(area.acc)}`}
        body={`Καλέστε στο ${office.phonePretty} ή στο ${practice.mobilePretty} και βρίσκουμε την πρώτη διαθέσιμη ώρα.`}
      />
    </>
  );
}
