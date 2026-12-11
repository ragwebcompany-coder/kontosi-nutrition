/**
 * Everything search engines and AI assistants read about the practice: the
 * canonical host, per-page metadata and the JSON-LD entity graph. Facts come
 * from content.ts, so the visible text and the structured data cannot drift.
 */
import type { Metadata } from "next";
import { areas } from "./areas";
import { affiliations, offices, practice, services } from "./content";

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://marialenakontosidiet.gr"
).replace(/\/$/, "");

/** Absolute URL with the trailing slash every page is served under. */
export function abs(path: string) {
  if (/^https?:/.test(path)) return path;
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (/\.[a-z0-9]+$/i.test(clean) || clean.endsWith("/")) return `${siteUrl}${clean}`;
  return `${siteUrl}${clean}/`;
}

export const ids = {
  person: `${siteUrl}/#marialena`,
  website: `${siteUrl}/#website`,
  office: (slug: string) => `${siteUrl}/#grafeio-${slug}`,
};

export const defaultImage = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  alt: `${practice.name}, ${practice.role} σε Λάρισα και Τύρναβο`,
};

/** Cut at a word boundary so Google shows a clean sentence, not a broken word. */
export function clip(text: string, max = 155) {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,.;:·–-]+$/, "")}…`;
}

const brandSuffix = ` | ${practice.name}`;

/**
 * Metadata for one page: title with the brand only when it fits in ~65
 * characters, a clipped description, self-referencing canonical and Open Graph.
 */
export function pageMeta({
  title,
  description,
  path,
  image,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  image?: { url: string; width?: number; height?: number; alt?: string };
  type?: "website" | "article" | "profile";
}): Metadata {
  const full =
    title.includes(practice.name) || title.length + brandSuffix.length > 65
      ? title
      : `${title}${brandSuffix}`;
  const desc = clip(description);
  const img = image ?? defaultImage;
  return {
    title: { absolute: full },
    description: desc,
    alternates: { canonical: abs(path) },
    openGraph: {
      type,
      url: abs(path),
      title: full,
      description: desc,
      siteName: practice.name,
      locale: "el_GR",
      images: [{ ...img, url: abs(img.url) }],
    },
  };
}

export const officeMeta: Record<
  string,
  { slug: string; postalCode: string; lat: number; lng: number; page: string; municipality: string }
> = {
  Λάρισα: {
    slug: "larisa",
    postalCode: "412 22",
    lat: 39.63836,
    lng: 22.41467,
    page: "/diaitologos-larisa/",
    municipality: "Δήμος Λαρισαίων",
  },
  Τύρναβος: {
    slug: "tyrnavos",
    postalCode: "401 00",
    lat: 39.73729,
    lng: 22.28806,
    page: "/diaitologos-tyrnavos/",
    municipality: "Δήμος Τυρνάβου",
  },
};

export const mapsUrl = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

function postalAddress(office: (typeof offices)[number]) {
  const m = officeMeta[office.city];
  return {
    "@type": "PostalAddress",
    streetAddress: office.address,
    addressLocality: office.city,
    postalCode: m.postalCode,
    addressRegion: "Θεσσαλία",
    addressCountry: "GR",
  };
}

const knowsAbout = [
  "Κλινική διατροφή",
  "Χρόνια νεφρική νόσος",
  "Διατροφή στην αιμοκάθαρση",
  "Περιτοναϊκή κάθαρση",
  "Νεφρολιθίαση",
  "Σακχαρώδης διαβήτης",
  "Υπέρταση",
  "Δυσλιπιδαιμίες",
  "Απώλεια βάρους",
  "Παχυσαρκία",
  "Λιπομέτρηση και ανάλυση σύστασης σώματος",
  "Διατροφή στην εγκυμοσύνη",
  "Διατροφή στον θηλασμό",
  "Διατροφή στην τρίτη ηλικία",
  "Διατροφική εκπαίδευση",
];

/** The graph on every page: the dietitian, her two offices and the website. */
export function baseGraph() {
  const person = {
    "@type": "Person",
    "@id": ids.person,
    name: practice.name,
    jobTitle: practice.role,
    description:
      "Διαιτολόγος - Διατροφολόγος με μεταπτυχιακό (MSc) στη Νεφρολογική Φροντίδα και γραφεία στη Λάρισα και στον Τύρναβο. Κλινική διατροφή, διαχείριση βάρους, διατροφή στα στάδια της ζωής.",
    url: abs("/viografiko/"),
    image: abs("/photos/portrait-desk.jpg"),
    telephone: `+30${practice.mobile}`,
    email: practice.email,
    knowsLanguage: ["el"],
    knowsAbout,
    worksFor: offices.map((o) => ({ "@id": ids.office(officeMeta[o.city].slug) })),
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "degree",
        name: "MSc Νεφρολογική Φροντίδα",
        educationalLevel: "Μεταπτυχιακό",
      },
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "degree",
        name: "BSc Διατροφής & Διαιτολογίας",
        educationalLevel: "Πτυχίο",
      },
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "certificate",
        name: "Πιστοποιητικό Παιδαγωγικής και Διδακτικής Επάρκειας (ΕΠΠΑΙΚ)",
        recognizedBy: { "@type": "Organization", name: "ΑΣΠΑΙΤΕ" },
      },
    ],
    affiliation: affiliations.map((a) => ({ "@type": "Organization", name: a.name })),
  };

  const officeNodes = offices.map((office) => {
    const m = officeMeta[office.city];
    return {
      "@type": "MedicalBusiness",
      "@id": ids.office(m.slug),
      name: `${practice.name}, ${practice.role} ${office.city === "Λάρισα" ? "Λάρισα" : "Τύρναβος"}`,
      alternateName: `Διαιτολογικό γραφείο ${office.city === "Λάρισα" ? "Λάρισας" : "Τυρνάβου"}`,
      description: `Διαιτολογικό γραφείο της ${practice.name} στ${office.city === "Λάρισα" ? "η Λάρισα" : "ον Τύρναβο"}: κλινική διατροφή, νεφρική νόσος, διαβήτης, απώλεια βάρους, λιπομέτρηση.`,
      url: abs(m.page),
      image: abs(office.photo.src),
      logo: abs("/logo.png"),
      telephone: `+30${office.phone}`,
      email: practice.email,
      medicalSpecialty: "DietNutrition",
      address: postalAddress(office),
      geo: { "@type": "GeoCoordinates", latitude: m.lat, longitude: m.lng },
      hasMap: mapsUrl(office.mapQuery),
      founder: { "@id": ids.person },
      employee: { "@id": ids.person },
      areaServed: [
        { "@type": "City", name: office.city },
        ...areas
          .filter((a) => a.office === office.city && !a.isOffice)
          .map((a) => ({ "@type": "Place", name: a.name, url: `${abs("/perioxes/")}#${a.slug}` })),
      ],
      availableService: services.flatMap((s) =>
        s.items.map((item) => ({
          "@type": "MedicalTherapy",
          name: item.name,
          url: abs(`/ypiresies/${s.slug}/`),
        })),
      ),
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "appointments",
        telephone: `+30${office.phone}`,
        availableLanguage: ["el"],
      },
    };
  });

  return {
    "@context": "https://schema.org",
    "@graph": [
      person,
      ...officeNodes,
      {
        "@type": "WebSite",
        "@id": ids.website,
        url: abs("/"),
        name: `${practice.name}, ${practice.role}`,
        inLanguage: "el",
        publisher: { "@id": ids.person },
      },
    ],
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Αρχική", path: "/" }, ...crumbs].map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: abs(c.path),
    })),
  };
}

export function faqLd(path: string, faq: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${abs(path)}#faq`,
    inLanguage: "el",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** Serialise for a <script type="application/ld+json">, safe inside HTML. */
export const ld = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
