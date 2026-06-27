"use client";

import { motion } from "framer-motion";
import { MapPin, CheckCircle2 } from "lucide-react";

const areas = [
  "Makindye",
  "Kibuye",
  "Entebbe Road",
  "Kololo",
  "Nakawa",
  "Kawempe",
  "Ntinda",
  "Bugolobi",
  "Munyonyo",
  "Kyambogo",
  "Namugongo",
  "Bweyogerere",
  "Kyengera",
  "Najjanankumbi",
  "Lubowa",
];

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.05 },
  },
};

const areaVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1 },
};

export function ServiceAreasSection() {
  return (
    <section className="bg-[var(--background)] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl lg:text-[clamp(2.5rem,5vw,4rem)]">
            Serving <span className="gradient-gold">All of Kampala</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-[var(--muted)]">
            From Kololo to Kawempe, Makindye to Nakawa — if you&apos;re in
            Kampala, we&apos;ll come to you.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Map Area */}
          <div className="relative col-span-2 flex min-h-[300px] items-center justify-center overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] lg:min-h-[400px]">
            <div className="absolute inset-0 opacity-10">
              <svg viewBox="0 0 400 400" className="h-full w-full">
                <circle
                  cx="200"
                  cy="200"
                  r="180"
                  fill="none"
                  stroke="var(--primary)"
                  strokeWidth="0.5"
                />
                <circle
                  cx="200"
                  cy="200"
                  r="120"
                  fill="none"
                  stroke="var(--primary)"
                  strokeWidth="0.5"
                />
                <circle
                  cx="200"
                  cy="200"
                  r="60"
                  fill="none"
                  stroke="var(--primary)"
                  strokeWidth="0.5"
                />
                <circle cx="200" cy="200" r="4" fill="var(--primary)" />
                <text
                  x="200"
                  y="195"
                  textAnchor="middle"
                  fill="var(--muted)"
                  fontSize="10"
                >
                  Kampala
                </text>
              </svg>
            </div>
            <div className="relative z-10 text-center">
              <MapPin className="mx-auto h-12 w-12 text-[var(--primary)]" />
              <p className="mt-2 font-heading text-lg font-bold text-[var(--foreground)]">
                Kibuye, Entebbe Road
              </p>
              <p className="text-sm text-[var(--muted)]">
                Serving all Kampala divisions
              </p>
            </div>
          </div>

          {/* Areas List */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="col-span-3 grid grid-cols-2 gap-3 sm:grid-cols-3"
          >
            {areas.map((area) => (
              <motion.div
                key={area}
                variants={areaVariants}
                className="flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 transition-all hover:border-[var(--primary)]/40 hover:bg-[var(--primary)]/5"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--primary)]" />
                <span className="text-sm font-medium text-[var(--foreground)]">
                  {area}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
