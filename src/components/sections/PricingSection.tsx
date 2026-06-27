"use client";

import { motion } from "framer-motion";
import { Check, Phone } from "lucide-react";

const plans = [
  {
    name: "Quick Fix",
    price: "UGX 50,000",
    description: "Diagnostics & minor repair",
    features: [
      "Vehicle diagnostic scan",
      "Minor mechanical repairs",
      "Fluid level check & top-up",
      "30-day warranty",
    ],
    popular: false,
  },
  {
    name: "Standard Service",
    price: "UGX 150,000",
    description: "Full inspection & service",
    features: [
      "Comprehensive vehicle inspection",
      "Oil & filter change",
      "Brake inspection & adjustment",
      "Battery & electrical check",
      "Tyre pressure & condition",
      "60-day warranty",
    ],
    popular: true,
  },
  {
    name: "Premium",
    price: "UGX 350,000",
    description: "Full service + parts",
    features: [
      "Everything in Standard",
      "Brake pad replacement",
      "Spark plug replacement",
      "Air & cabin filter replacement",
      "Coolant & transmission fluid",
      "90-day warranty",
    ],
    popular: false,
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="bg-[var(--background)] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl lg:text-[clamp(2.5rem,5vw,4rem)]">
            Transparent{" "}
            <span className="gradient-gold">Pricing.</span>{" "}
            No Surprises.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-[var(--muted)]">
            Fixed prices for common services. Exact quote provided before work
            begins.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative rounded-xl border p-6 transition-all duration-300 ${
                plan.popular
                  ? "border-[var(--primary)] bg-[var(--primary)]/5"
                  : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--primary)]/30"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[var(--primary)] px-4 py-1 text-xs font-bold text-[var(--primary-foreground)]">
                  Most Popular
                </div>
              )}

              <div className="pt-2">
                <h3 className="font-heading text-xl font-bold text-[var(--foreground)]">
                  {plan.name}
                </h3>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  {plan.description}
                </p>
                <div className="mt-4">
                  <span className="font-heading text-3xl font-bold text-[var(--primary)]">
                    {plan.price}
                  </span>
                  <span className="text-sm text-[var(--muted)]">
                    {" "}
                    / estimate
                  </span>
                </div>
              </div>

              <ul className="mt-6 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]" />
                    <span className="text-sm text-[var(--muted)]">{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="https://wa.me/256700426891"
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-6 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold transition-all ${
                  plan.popular
                    ? "bg-[var(--primary)] text-[var(--primary-foreground)] hover:brightness-110"
                    : "border border-[var(--border)] text-[var(--foreground)] hover:bg-[var(--secondary)]"
                }`}
              >
                <Phone className="h-4 w-4" />
                Get Exact Quote
              </a>
            </motion.div>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-[var(--muted)]">
          Prices vary by vehicle make and model. Contact us for an exact quote.
        </p>
      </div>
    </section>
  );
}
