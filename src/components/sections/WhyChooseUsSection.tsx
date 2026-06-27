"use client";

import { motion } from "framer-motion";
import { ThumbsUp, Timer, DollarSign, MessageCircle, Shield, Star } from "lucide-react";

const reasons = [
  {
    icon: Timer,
    title: "We Come to You",
    description: "No towing, no waiting rooms. We service your car at home, office, or roadside.",
  },
  {
    icon: DollarSign,
    title: "Fixed Pricing",
    description: "Know the cost before we start. No surprise bills, no hidden fees — ever.",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Booking",
    description: "Book your service with a single WhatsApp message. Fast, easy, and familiar.",
  },
  {
    icon: Shield,
    title: "Certified Mechanics",
    description: "Trained professionals with years of experience. Your car is in safe hands.",
  },
  {
    icon: ThumbsUp,
    title: "Warranty on All Work",
    description: "30-day warranty on every repair. If something's not right, we make it right.",
  },
  {
    icon: Star,
    title: "7+ Years of Trust",
    description: "Serving Kampala since 2018. Built on word-of-mouth and honest work.",
  },
];

export function WhyChooseUsSection() {
  return (
    <section className="border-t border-[var(--border)] bg-[var(--surface)] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl lg:text-[clamp(2.5rem,5vw,4rem)]">
            The <span className="gradient-gold">Makwo Difference</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-[var(--muted)]">
            Why thousands of Kampala drivers trust us with their cars.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, i) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="group relative rounded-xl border border-[var(--border)] bg-[var(--background)] p-6 transition-all duration-300 hover:border-[var(--primary)]/40"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--primary)]/10 text-[var(--primary)]">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-heading text-lg font-bold text-[var(--foreground)]">
                  {reason.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                  {reason.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 overflow-hidden rounded-xl border border-[var(--border)]"
        >
          <div className="grid grid-cols-3 border-b border-[var(--border)] bg-[var(--surface)]">
            <div className="p-4 font-heading text-sm font-bold uppercase tracking-wider text-[var(--muted)]">
              &nbsp;
            </div>
            <div className="p-4 text-center font-heading text-sm font-bold text-[var(--primary)]">
              Makwo Mobile
            </div>
            <div className="p-4 text-center font-heading text-sm font-bold text-[var(--muted)]">
              Traditional Garage
            </div>
          </div>
          {[
            { feature: "Location", us: "Comes to you", them: "You go to them" },
            { feature: "Pricing", us: "Fixed upfront", them: "Often surprises" },
            { feature: "Hours", us: "24/7", them: "Business hours" },
            { feature: "Booking", us: "WhatsApp in seconds", them: "Phone tag or walk-in" },
            { feature: "Warranty", us: "30 days on all work", them: "Varies" },
          ].map((row, i) => (
            <div
              key={row.feature}
              className={`grid grid-cols-3 ${
                i < 4 ? "border-b border-[var(--border)]" : ""
              }`}
            >
              <div className="p-4 text-sm font-medium text-[var(--foreground)]">
                {row.feature}
              </div>
              <div className="p-4 text-center text-sm text-[var(--primary)]">
                {row.us}
              </div>
              <div className="p-4 text-center text-sm text-[var(--muted)]">
                {row.them}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
