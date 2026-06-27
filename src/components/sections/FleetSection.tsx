"use client";

import { motion } from "framer-motion";
import { Truck, ClipboardCheck, Clock, TrendingDown } from "lucide-react";

const benefits = [
  {
    icon: ClipboardCheck,
    title: "Scheduled Maintenance",
    description: "Regular service intervals tailored to your fleet's needs. Never miss an oil change again.",
  },
  {
    icon: Truck,
    title: "Priority Dispatch",
    description: "Fleet customers get priority scheduling. When a vehicle goes down, we're there first.",
  },
  {
    icon: TrendingDown,
    title: "Fleet Discounts",
    description: "Volume pricing on parts and labor. The more vehicles you have, the more you save.",
  },
  {
    icon: Clock,
    title: "Monthly Reporting",
    description: "Detailed reports on fleet health, costs, and maintenance history. Full transparency.",
  },
];

export function FleetSection() {
  return (
    <section className="border-t border-[var(--border)] bg-[var(--surface)] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="font-heading text-xs font-bold uppercase tracking-widest text-[var(--primary)]">
              For Business
            </span>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Fleet Management That{" "}
              <span className="gradient-gold">Keeps You Moving</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
              Dedicated fleet maintenance programs for hotels, tour companies,
              delivery services, and corporate fleets. Minimize downtime,
              maximize reliability.
            </p>

            <div className="mt-8 space-y-6">
              {benefits.map((b) => {
                const Icon = b.icon;
                return (
                  <div key={b.title} className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--primary)]/10">
                      <Icon className="h-5 w-5 text-[var(--primary)]" />
                    </div>
                    <div>
                      <h4 className="font-heading text-base font-bold text-[var(--foreground)]">
                        {b.title}
                      </h4>
                      <p className="mt-1 text-sm text-[var(--muted)]">
                        {b.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <a
              href="https://wa.me/256700426891"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-6 py-3 font-heading text-sm font-bold text-[var(--primary-foreground)] transition-all hover:brightness-110"
            >
              <Truck className="h-4 w-4" />
              Get a Fleet Quote
            </a>
          </motion.div>

          {/* Stats Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-8"
          >
            <div className="grid grid-cols-2 gap-6">
              {[
                { value: "50+", label: "Fleet Clients" },
                { value: "200+", label: "Fleet Vehicles" },
                { value: "98%", label: "Uptime Rate" },
                { value: "24hr", label: "Response Time" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="font-heading text-3xl font-bold text-[var(--primary)]">
                    {stat.value}
                  </div>
                  <div className="text-xs text-[var(--muted)]">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
