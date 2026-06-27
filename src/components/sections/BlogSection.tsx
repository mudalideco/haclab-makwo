"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const articles = [
  {
    title: "5 Signs Your Brakes Need Immediate Attention",
    excerpt:
      "Squealing, grinding, or a soft brake pedal? Don't ignore these warning signs — your safety depends on it.",
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600&q=80",
  },
  {
    title: "How to Prepare Your Car for Kampala's Rainy Season",
    excerpt:
      "Heavy rains are coming. Here's how to make sure your car doesn't leave you stranded in a downpour.",
    image:
      "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=600&q=80",
  },
  {
    title: "Why Regular Oil Changes Save You Money Long-Term",
    excerpt:
      "Skipping oil changes might save you UGX 50,000 now — but it could cost you millions in engine repairs later.",
    image:
      "https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?w=600&q=80",
  },
];

export function BlogSection() {
  return (
    <section className="border-t border-[var(--border)] bg-[var(--surface)] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl lg:text-[clamp(2.5rem,5vw,4rem)]">
            Kampala{" "}
            <span className="gradient-gold">Car Care Tips</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-[var(--muted)]">
            Expert advice to keep your car running smoothly on Kampala&apos;s
            roads.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {articles.map((article, i) => (
            <motion.article
              key={article.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--background)] transition-all duration-300 hover:border-[var(--primary)]/30"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h3 className="font-heading text-base font-bold text-[var(--foreground)] transition-colors group-hover:text-[var(--primary)]">
                  {article.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                  {article.excerpt}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[var(--primary)]">
                  Read More <ArrowRight className="h-3 w-3" />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
