import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/Reveal";
import { practice } from "@/lib/content";

export function About() {
  return (
    <section className="bg-ink py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-12 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:px-10">
        <Reveal>
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[24px]">
            <Image
              src="/photos/portrait-consultation.jpg"
              alt={`Η ${practice.name} κατά τη διάρκεια συνεδρίας`}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <h2 className="max-w-[20ch] font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-bone md:text-4xl lg:text-5xl">
              Μια συνεδρία που ξεκινά από την ιατρική σας εικόνα
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="mt-7 max-w-[58ch] font-body text-[16px] leading-relaxed text-muted md:text-[17px]">
              Κάθε πλάνο στηρίζεται στις εξετάσεις, στη φαρμακευτική αγωγή και στην
              καθημερινότητά σας. Στα γραφεία σε Λάρισα και Τύρναβο γίνεται πλήρης
              ανάλυση σύστασης σώματος, ώστε η πρόοδος να παρακολουθείται με μετρήσεις
              και όχι μόνο με το βάρος στη ζυγαριά.
            </p>
          </Reveal>

          <Reveal delay={0.14}>
            <blockquote className="mt-10 border-l-2 border-accent pl-6">
              <p className="max-w-[46ch] font-display text-xl font-semibold leading-snug tracking-tight text-bone md:text-2xl">
                Στόχος δεν είναι μια δίαιτα που θα αντέξετε για λίγους μήνες, αλλά ένας
                τρόπος διατροφής που στέκεται δίπλα στη θεραπεία σας.
              </p>
              <footer className="mt-4 font-body text-[13.5px] text-muted">
                {practice.name}, {practice.role}
              </footer>
            </blockquote>
          </Reveal>

          <Reveal delay={0.18}>
            <Link
              href="/viografiko"
              className="mt-10 inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 font-display text-[14px] font-semibold whitespace-nowrap text-bone transition-colors hover:border-accent/60"
            >
              Σπουδές και εξειδίκευση
              <ArrowUpRight size={16} />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
