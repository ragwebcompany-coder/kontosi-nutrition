import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd, type Crumb } from "@/lib/seo";

/** Visible trail and BreadcrumbList from the same list, so they never disagree. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all = [{ name: "Αρχική", path: "/" }, ...items];
  return (
    <>
      <JsonLd data={breadcrumbLd(items)} />
      <nav aria-label="Διαδρομή" className="font-body text-[13px] text-muted">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {all.map((c, i) => (
            <li key={c.path} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden="true" className="text-line">/</span>}
              {i < all.length - 1 ? (
                <Link href={c.path} className="transition-colors hover:text-accent">
                  {c.name}
                </Link>
              ) : (
                <span aria-current="page" className="text-ink/70">
                  {c.name}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
