"use client";

import { motion } from "framer-motion";
import { Phone, MessageSquare } from "lucide-react";

export function CTActionSection() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary)]/20 via-[var(--surface)] to-[var(--background)]" />
      <div className="absolute inset-0 opacity-5">
        <svg className="h-full w-full" viewBox="0 0 800 400">
          <circle cx="200" cy="200" r="300" fill="var(--primary)" />
          <circle cx="600" cy="100" r="200" fill="var(--accent)" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl lg:text-[clamp(2.5rem,5vw,4rem)]">
            Stuck on the Road?{" "}
            <span className="gradient-gold">We&apos;re One Call Away.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-[var(--muted)]">
            24/7 mobile mechanic service across Kampala. Free quote — no
            call-out fee with repair — certified mechanics.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="tel:+256700426891"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-8 py-4 font-heading text-base font-bold text-[var(--foreground)] transition-all hover:bg-[var(--secondary)]"
            >
              <Phone className="h-5 w-5 text-[var(--primary)]" />
              +256 700 426 891
            </a>
            <a
              href="https://wa.me/256700426891"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-8 py-4 font-heading text-base font-bold text-[var(--primary-foreground)] transition-all hover:brightness-110"
            >
              <MessageSquare className="h-5 w-5" />
              WhatsApp Us
            </a>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-[var(--muted)]">
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--success)]" />
              Free quote
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--success)]" />
              No call-out fee with repair
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--success)]" />
              Certified mechanics
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
