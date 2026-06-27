"use client";

import { motion } from "framer-motion";
import { Phone, MapPin, Wrench, Car } from "lucide-react";

const steps = [
  {
    icon: Phone,
    step: "01",
    title: "Call or WhatsApp Us",
    description:
      "Tell us your issue and location. We'll give you a fixed price over the phone — no surprises.",
  },
  {
    icon: MapPin,
    step: "02",
    title: "We Dispatch",
    description:
      "A certified mechanic heads to your location — home, office, or roadside. Usually within 60 minutes.",
  },
  {
    icon: Wrench,
    step: "03",
    title: "We Fix It",
    description:
      "On-the-spot diagnostics and repair using professional tools. Most common fixes done in under 2 hours.",
  },
  {
    icon: Car,
    step: "04",
    title: "You Drive Away",
    description:
      "Back on the road with a warranty on our work. No towing, no waiting room, no hassle.",
  },
];

const lineVariants = {
  hidden: { height: 0 },
  show: { height: "100%" },
};

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="border-t border-[var(--border)] bg-[var(--surface)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl lg:text-[clamp(2.5rem,5vw,4rem)]">
            Garage Service{" "}
            <span className="gradient-gold">Without the Garage</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-[var(--muted)]">
            Four simple steps to get your car fixed without leaving your home or
            office.
          </p>
        </div>

        <div className="relative mx-auto max-w-3xl">
          {/* Vertical line */}
          <div className="absolute left-8 top-0 bottom-0 hidden w-px bg-[var(--border)] md:block">
            <motion.div
              variants={lineVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="w-full bg-gradient-to-b from-[var(--primary)] to-transparent"
            />
          </div>

          <div className="space-y-12 md:space-y-16">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="relative flex items-start gap-6 md:gap-10"
                >
                  {/* Step Number Circle */}
                  <div className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-[var(--primary)] bg-[var(--background)]">
                    <Icon className="h-7 w-7 text-[var(--primary)]" />
                  </div>

                  {/* Content */}
                  <div className="pt-2">
                    <span className="font-heading text-xs font-bold uppercase tracking-widest text-[var(--primary)]">
                      Step {step.step}
                    </span>
                    <h3 className="mt-1 font-heading text-xl font-bold text-[var(--foreground)]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
