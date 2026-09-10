"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { services } from "@/lib/content";

/**
 * Sticky index on the left, the detail of each pillar scrolling on the right.
 * The index highlight is state feedback: it tells you where you are inside a
 * long clinical list without a scrollbar-driven progress gimmick.
 */
export function Services() {
  const [active, setActive] = useState(services[0].slug);
  const refs = useRef<Record<string, HTMLElement | null>>({});
  const reduce = useReducedMotion();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 },
    );
    Object.values(refs.current).forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="ypiresies" className="border-t border-line/60 bg-ink-2 py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <p className="font-body text-[12px] uppercase tracking-[0.24em] text-accent">
          Υπηρεσίες
        </p>
        <h2 className="mt-5 max-w-[22ch] font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-bone md:text-4xl lg:text-5xl">
          Τέσσερις τομείς, ένα εξατομικευμένο πλάνο
        </h2>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,20rem)_1fr] lg:gap-20">
          <nav aria-label="Τομείς υπηρεσιών" className="lg:sticky lg:top-28 lg:self-start">
            <ul className="flex flex-col">
              {services.map((service) => {
                const isActive = active === service.slug;
                return (
                  <li key={service.slug}>
                    <a
                      href={`#${service.slug}`}
                      className={`flex items-start gap-4 border-t border-line py-4 font-display text-[15.5px] font-semibold leading-snug transition-colors ${
                        isActive ? "text-bone" : "text-muted hover:text-bone"
                      }`}
                    >
                      <span
                        aria-hidden
                        className={`mt-2 h-px shrink-0 transition-all duration-500 ${
                          isActive ? "w-8 bg-accent" : "w-3 bg-line"
                        }`}
                      />
                      {service.title}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex flex-col gap-20 lg:gap-28">
            {services.map((service) => (
              <article
                key={service.slug}
                id={service.slug}
                ref={(el) => {
                  refs.current[service.slug] = el;
                }}
                className="scroll-mt-28"
              >
                <h3 className="max-w-[20ch] font-display text-2xl font-bold leading-tight tracking-tight text-bone md:text-3xl">
                  {service.title}
                </h3>
                <p className="mt-4 max-w-[58ch] font-body text-[16px] leading-relaxed text-muted">
                  {service.lead}
                </p>

                {service.photo && (
                  <div className="relative mt-9 aspect-[16/10] w-full overflow-hidden rounded-[24px]">
                    <Image
                      src={service.photo.src}
                      alt={service.photo.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 55vw"
                      className="object-cover object-center"
                    />
                  </div>
                )}

                <ul className="mt-10 grid grid-cols-1 gap-x-12 gap-y-8 md:grid-cols-2">
                  {service.items.map((item, i) => (
                    <motion.li
                      key={item.name}
                      initial={reduce ? false : { opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{
                        duration: 0.55,
                        delay: i * 0.05,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <h4 className="font-display text-[16px] font-bold tracking-tight text-accent">
                        {item.name}
                      </h4>
                      <p className="mt-2 max-w-[42ch] font-body text-[15px] leading-relaxed text-muted">
                        {item.detail}
                      </p>
                    </motion.li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
