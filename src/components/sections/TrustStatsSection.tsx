"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: "7+", label: "Years Experience", suffix: "" },
  { value: "500", label: "Cars Serviced", suffix: "+" },
  { value: "24/7", label: "Availability", suffix: "" },
  { value: "100%", label: "Kampala Coverage", suffix: "" },
];

export function TrustStatsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const countersRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      countersRef.current.forEach((el) => {
        if (!el) return;
        const valueEl = el.querySelector(".stat-value");
        if (!valueEl) return;
        gsap.from(valueEl, {
          scale: 0.5,
          opacity: 0,
          duration: 0.6,
          stagger: 0.15,
          ease: "back.out(2)",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative border-y border-[var(--border)] bg-[var(--surface)]"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              ref={(el) => {
                countersRef.current[i] = el;
              }}
              className="text-center"
            >
              <div className="stat-value font-heading text-3xl font-bold text-[var(--primary)] sm:text-4xl lg:text-5xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs font-medium uppercase tracking-wider text-[var(--muted)] sm:text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
