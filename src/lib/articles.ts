/**
 * The client's articles and recipes. The text lives in articles.json, which
 * tools/import-articles.py writes from her .docx files; edit the script (or
 * the JSON) rather than retyping text here. Adding an entry creates its page
 * and its sitemap entry on its own.
 */
import data from "./articles.json";

export type Inline = string | { t: string; b: boolean };
export type RichText = string | Inline[];

export type Block =
  | { type: "p"; content: RichText }
  | { type: "h2"; text: string }
  | { type: "ul"; items: RichText[] }
  | { type: "img"; src: string; alt: string | null; caption: string | null }
  | { type: "table"; head: string[] | null; rows: string[][]; rowHeaders: boolean }
  | { type: "link"; text: string; href: string };

export type Article = {
  slug: string;
  category: CategoryId;
  title: string;
  excerpt: string;
  minutes: number;
  body: Block[];
  references: string[];
};

export const categories = [
  { id: "nefriki-noso", label: "Νεφρική νόσος" },
  { id: "nosimata", label: "Χρόνια νοσήματα" },
  { id: "varos", label: "Βάρος και παχυσαρκία" },
  { id: "paidia", label: "Παιδιά και έφηβοι" },
  { id: "trofima", label: "Τρόφιμα" },
  { id: "syntages", label: "Συνταγές" },
] as const;

export type CategoryId = (typeof categories)[number]["id"];

export const articles = data as Article[];

export const categoryLabel = (id: CategoryId) =>
  categories.find((c) => c.id === id)?.label ?? "";
