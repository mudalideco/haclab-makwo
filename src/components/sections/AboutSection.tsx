"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Shield, Heart, Award } from "lucide-react";

export function AboutSection() {
  return (
    <section id="about" className="border-t border-[var(--border)] bg-[var(--surface)] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative aspect-[4/3] overflow-hidden rounded-xl"
          >
            <Image
              src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=800&q=80"
              alt="Kasekende Ashraf — Makwo founder and lead mechanic"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)]/60 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <div className="rounded-lg bg-[var(--background)]/80 backdrop-blur-sm p-3">
                <p className="font-heading text-sm font-bold text-[var(--primary)]">
                  Kasekende Ashraf
                </p>
                <p className="text-xs text-[var(--muted)]">
                  Founder & Lead Mechanic
                </p>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="font-heading text-xs font-bold uppercase tracking-widest text-[var(--primary)]">
              Our Story
            </span>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Born on{" "}
              <span className="gradient-gold">Entebbe Road.</span>
              <br />
              Built for Kampala.
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-[var(--muted)]">
              Kasekende Ashraf started Makwo in 2018 with one toolbox and a
              motorcycle. He saw a problem: Kampala drivers were wasting hours
              at repair shops, missing work, and getting surprised by bills.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
              His solution? A mobile mechanic service that comes to you. Fair
              prices. Fixed upfront. No waiting rooms. Word spread fast — from
              Kibuye to Kololo, from Makindye to Nakawa.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
              Today, Makwo serves all of Kampala with a team of certified
              mechanics. But the mission hasn&apos;t changed: honest repairs at
              fair prices, delivered wherever you are.
            </p>

            {/* Values */}
            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { icon: Shield, label: "Honesty" },
                { icon: Heart, label: "Care" },
                { icon: Award, label: "Quality" },
              ].map((v) => {
                const Icon = v.icon;
                return (
                  <div
                    key={v.label}
                    className="rounded-lg border border-[var(--border)] bg-[var(--background)] p-3 text-center"
                  >
                    <Icon className="mx-auto h-5 w-5 text-[var(--primary)]" />
                    <span className="mt-1 block text-xs font-medium text-[var(--foreground)]">
                      {v.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
