"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "James M.",
    location: "Kololo",
    text: "My car broke down on Jinja Road at 11 PM. Called Makwo and they were there in 45 minutes. Fixed the issue on the spot. Absolute lifesaver.",
    rating: 5,
  },
  {
    name: "Sarah N.",
    location: "Ntinda",
    text: "I've been using Makwo for fleet maintenance for 2 years. They're professional, punctual, and their pricing is transparent. Best decision we made.",
    rating: 5,
  },
  {
    name: "Peter K.",
    location: "Makindye",
    text: "No more taking my car to the garage and waiting all day. They come to my office, fix it while I work, and I drive home. Simple as that.",
    rating: 5,
  },
  {
    name: "Grace A.",
    location: "Bugolobi",
    text: "Fair prices, honest advice, and great work. They could have charged me for unnecessary repairs but they didn't. That's rare these days.",
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section className="bg-[var(--background)] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl lg:text-[clamp(2.5rem,5vw,4rem)]">
            What Kampala{" "}
            <span className="gradient-gold">Drivers Say</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-[var(--muted)]">
            Real reviews from real customers across Kampala.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-300 hover:border-[var(--primary)]/30"
            >
              {/* Stars */}
              <div className="mb-4 flex gap-1">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 fill-[var(--primary)] text-[var(--primary)]"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-sm leading-relaxed text-[var(--muted)] italic">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Author */}
              <div className="mt-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--primary)]/20 text-sm font-bold text-[var(--primary)]">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-semibold text-[var(--foreground)]">
                    {t.name}
                  </div>
                  <div className="text-xs text-[var(--muted)]">{t.location}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
