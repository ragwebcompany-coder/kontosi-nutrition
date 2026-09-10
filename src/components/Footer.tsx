import Image from "next/image";
import { nav, practice } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-line/60 bg-ink-2 py-14">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-10 px-5 lg:flex-row lg:items-end lg:justify-between lg:px-10">
        <div>
          <Image src="/logo.png" alt="" width={1200} height={813} className="h-11 w-auto" />
          <p className="mt-5 font-display text-[16px] font-bold tracking-tight text-bone">
            {practice.name}
          </p>
          <p className="mt-1 font-body text-[14.5px] text-muted">{practice.role}</p>
        </div>

        <nav className="flex flex-wrap gap-x-7 gap-y-3">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-body text-[14.5px] text-muted transition-colors hover:text-bone"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="mx-auto mt-12 max-w-[1400px] border-t border-line px-5 pt-6 lg:px-10">
        <p className="font-body text-[13px] text-muted">
          {new Date().getFullYear()} {practice.name}. Με επιφύλαξη παντός δικαιώματος.
        </p>
      </div>
    </footer>
  );
}
