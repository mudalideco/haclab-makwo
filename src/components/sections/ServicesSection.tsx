"use client";

import { motion } from "framer-motion";
import {
  Wrench,
  Car,
  Battery,
  Truck,
  Brush,
  ShieldAlert,
} from "lucide-react";

const services = [
  {
    icon: Wrench,
    title: "Mobile Engine Repair",
    description:
      "Full diagnostics and engine service at your location. From strange noises to complete breakdowns — we arrive equipped.",
    highlight: true,
  },
  {
    icon: Car,
    title: "Brake & Suspension",
    description:
      "Squealing brakes? Bumpy ride? We inspect and repair your braking and suspension system wherever you're parked.",
  },
  {
    icon: Battery,
    title: "Electrical Diagnostics",
    description:
      "Battery, alternator, wiring, and computer diagnostics. Modern cars need modern tools — we bring them to you.",
  },
  {
    icon: Truck,
    title: "Fleet Management",
    description:
      "Scheduled maintenance for business fleets. Keep your entire fleet on the road with priority dispatch and consolidated billing.",
  },
  {
    icon: Brush,
    title: "Panel Beating & Spraying",
    description:
      "Bodywork repairs, dent removal, and paint restoration. We make your car look as good as it runs.",
  },
  {
    icon: ShieldAlert,
    title: "Towing & Recovery",
    description:
      "24/7 emergency towing across Kampala. Stranded? One call and we're on our way.",
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

export function ServicesSection() {
  return (
    <section id="services" className="bg-[var(--background)] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-16 text-center">
          <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl lg:text-[clamp(2.5rem,5vw,4rem)]">
            What We Fix.{" "}
            <span className="gradient-gold">Wherever You Are.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-[var(--muted)]">
            Every service delivered at your home, office, or roadside — anywhere
            in Kampala.
          </p>
        </div>

        {/* Services Grid — Bento */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                variants={cardVariants}
                className={`group relative overflow-hidden rounded-xl border p-6 transition-all duration-300 ${
                  service.highlight
                    ? "border-[var(--primary)]/30 bg-[var(--primary)]/5 hover:border-[var(--primary)]/60"
                    : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--muted)]"
                }`}
              >
                {/* Icon */}
                <div
                  className={`mb-4 flex h-12 w-12 items-center justify-center rounded-lg ${
                    service.highlight
                      ? "bg-[var(--primary)]/20 text-[var(--primary)]"
                      : "bg-[var(--secondary)] text-[var(--primary)]"
                  }`}
                >
                  <Icon className="h-6 w-6" />
                </div>

                {/* Title */}
                <h3 className="font-heading text-lg font-bold text-[var(--foreground)]">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                  {service.description}
                </p>

                {/* Gold line accent on hover */}
                <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-[var(--primary)] transition-all duration-300 group-hover:w-full" />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
