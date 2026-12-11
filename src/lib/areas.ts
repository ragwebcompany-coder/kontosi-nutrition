/**
 * Local pages «Διαιτολόγος <περιοχή>». Two are the real offices; the rest are
 * nearby towns, each sent to its closest office with the true straight-line
 * distance. Never write that there is an office in a town that has none.
 *
 * Coordinates: OpenStreetMap (Nominatim), town centres.
 */

export type Area = {
  slug: string;
  /** Nominative: «Γιάννουλη». */
  name: string;
  /** Accusative with article, for «κοντά σ…» / «από …»: «τη Γιάννουλη». */
  acc: string;
  municipality: string;
  lat: number;
  lng: number;
  /** Which office serves it. */
  office: "Λάρισα" | "Τύρναβος";
  /** True for the two towns with an actual office. */
  isOffice?: boolean;
};

export const areas: Area[] = [
  { slug: "diaitologos-larisa", name: "Λάρισα", acc: "τη Λάρισα", municipality: "Δήμος Λαρισαίων", lat: 39.6384, lng: 22.4147, office: "Λάρισα", isOffice: true },
  { slug: "diaitologos-tyrnavos", name: "Τύρναβος", acc: "τον Τύρναβο", municipality: "Δήμος Τυρνάβου", lat: 39.7373, lng: 22.2881, office: "Τύρναβος", isOffice: true },
  { slug: "diaitologos-giannouli", name: "Γιάννουλη", acc: "τη Γιάννουλη", municipality: "Δήμος Λαρισαίων", lat: 39.6661, lng: 22.3957, office: "Λάρισα" },
  { slug: "diaitologos-terpsithea", name: "Τερψιθέα", acc: "την Τερψιθέα", municipality: "Δήμος Λαρισαίων", lat: 39.6191, lng: 22.3514, office: "Λάρισα" },
  { slug: "diaitologos-falani", name: "Φαλάνη", acc: "τη Φαλάνη", municipality: "Δήμος Λαρισαίων", lat: 39.7207, lng: 22.3972, office: "Λάρισα" },
  { slug: "diaitologos-nikaia", name: "Νίκαια", acc: "τη Νίκαια", municipality: "Δήμος Κιλελέρ", lat: 39.563, lng: 22.4666, office: "Λάρισα" },
  { slug: "diaitologos-platykampos", name: "Πλατύκαμπος", acc: "τον Πλατύκαμπο", municipality: "Δήμος Κιλελέρ", lat: 39.622, lng: 22.536, office: "Λάρισα" },
  { slug: "diaitologos-ampelonas", name: "Αμπελώνας", acc: "τον Αμπελώνα", municipality: "Δήμος Τυρνάβου", lat: 39.7472, lng: 22.3627, office: "Τύρναβος" },
  { slug: "diaitologos-dendra", name: "Δένδρα", acc: "τα Δένδρα", municipality: "Δήμος Τυρνάβου", lat: 39.6886, lng: 22.3378, office: "Τύρναβος" },
  { slug: "diaitologos-damasi", name: "Δαμάσι", acc: "το Δαμάσι", municipality: "Δήμος Τυρνάβου", lat: 39.7126, lng: 22.1877, office: "Τύρναβος" },
];

/** «σ» + accusative: «στη Γιάννουλη», «στον Τύρναβο», «στα Δένδρα». */
export const se = (acc: string) => `σ${acc}`;

const officeCoords = {
  Λάρισα: [39.6384, 22.4147],
  Τύρναβος: [39.7373, 22.2881],
} as const;

function haversine(a: readonly [number, number], b: readonly [number, number]) {
  const R = 6371;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(b[0] - a[0]);
  const dLng = toRad(b[1] - a[1]);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a[0])) * Math.cos(toRad(b[0])) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/** Straight-line km from the serving office, rounded to the half km. */
export function distanceKm(area: Area) {
  return Math.round(haversine(officeCoords[area.office], [area.lat, area.lng]) * 2) / 2;
}

export function distanceText(area: Area) {
  const d = distanceKm(area);
  if (d < 1) return "λιγότερο από 1 χλμ";
  return `περίπου ${String(d).replace(".", ",")} χλμ`;
}

const compass = ["βόρεια", "βορειοανατολικά", "ανατολικά", "νοτιοανατολικά", "νότια", "νοτιοδυτικά", "δυτικά", "βορειοδυτικά"];

/** Where the town lies, seen from the office. */
export function directionFromOffice(area: Area) {
  const [lat1, lng1] = officeCoords[area.office];
  const y = area.lat - lat1;
  const x = (area.lng - lng1) * Math.cos((lat1 * Math.PI) / 180);
  const deg = ((Math.atan2(x, y) * 180) / Math.PI + 360) % 360;
  return compass[Math.round(deg / 45) % 8];
}

/** The five nearest other areas, for the «κοντινές περιοχές» chips. */
export function nearby(area: Area, n = 5) {
  return areas
    .filter((a) => a.slug !== area.slug)
    .map((a) => ({ a, d: haversine([area.lat, area.lng], [a.lat, a.lng]) }))
    .sort((x, y) => x.d - y.d)
    .slice(0, n)
    .map((x) => x.a);
}

/**
 * For every page, k of n indices with the least overlap between pages, so two
 * local pages share as little as possible. Deterministic across builds.
 */
export function spread(nItems: number, k: number, nPages: number) {
  const combos: number[][] = [];
  const rec = (start: number, acc: number[]) => {
    if (acc.length === k) return void combos.push([...acc]);
    for (let i = start; i < nItems; i++) rec(i + 1, [...acc, i]);
  };
  rec(0, []);
  const chosen: Set<number>[] = [];
  const used = new Array(nItems).fill(0);
  for (let p = 0; p < nPages; p++) {
    let best = combos[0];
    let bestKey: number[] | null = null;
    for (const c of combos) {
      const overlaps = chosen.map((s) => c.filter((x) => s.has(x)).length);
      const key = [
        overlaps.length ? Math.max(...overlaps) : 0,
        overlaps.reduce((a, b) => a + b, 0),
        c.reduce((a, x) => a + used[x], 0),
      ];
      if (!bestKey || key[0] < bestKey[0] || (key[0] === bestKey[0] && (key[1] < bestKey[1] || (key[1] === bestKey[1] && key[2] < bestKey[2])))) {
        best = c;
        bestKey = key;
      }
    }
    chosen.push(new Set(best));
    best.forEach((x) => used[x]++);
  }
  return chosen.map((s) => [...s].sort((a, b) => a - b));
}

export const directionsUrl = (origin: string, destination: string) =>
  `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(destination)}`;
