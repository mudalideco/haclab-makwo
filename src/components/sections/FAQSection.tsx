"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "How quickly can you get to me?",
    a: "We typically arrive within 60 minutes anywhere in Kampala. For emergencies, we prioritize and can often be there in 30-45 minutes.",
  },
  {
    q: "What areas do you cover?",
    a: "We cover all Kampala divisions: Makindye, Nakawa, Kawempe, Lubaga, and Central. Also serve surrounding areas like Ntinda, Kyambogo, Bweyogerere, and Najjanankumbi.",
  },
  {
    q: "Do you carry spare parts?",
    a: "Yes, we carry common spare parts for popular makes (Toyota, Honda, Nissan, Mercedes, etc.) in our service vehicle. For specialized parts, we can source and install them.",
  },
  {
    q: "Are you available on holidays?",
    a: "Absolutely. We operate 24/7, 365 days a year — including public holidays and weekends. Car trouble doesn't take a holiday.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept mobile money (MTN, Airtel), cash, and bank transfers. Payment is collected after work is completed and you're satisfied.",
  },
  {
    q: "Do you offer warranty on repairs?",
    a: "Yes, we offer a 30-day warranty on all repairs and services. If something goes wrong, we'll fix it at no extra cost.",
  },
  {
    q: "Can you fix all car makes and models?",
    a: "We service all makes and models — from Japanese and European to American and Chinese brands. Our mechanics are trained on a wide range of vehicles.",
  },
  {
    q: "Is there a call-out fee?",
    a: "There's no call-out fee when you proceed with a repair. If you just need a diagnostic with no repair, there's a small inspection fee of UGX 20,000.",
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-[var(--background)] py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl lg:text-[clamp(2.5rem,5vw,4rem)]">
            Common{" "}
            <span className="gradient-gold">Questions</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-[var(--muted)]">
            Everything you need to know about our mobile mechanic service.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden"
            >
              <button
                onClick={() => toggle(i)}
                className="flex w-full items-center justify-between p-4 text-left transition-colors hover:bg-[var(--card)]"
              >
                <span className="font-heading text-sm font-bold text-[var(--foreground)] sm:text-base">
                  {faq.q}
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-[var(--primary)] transition-transform duration-300 ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-[var(--border)] px-4 py-4">
                      <p className="text-sm leading-relaxed text-[var(--muted)]">
                        {faq.a}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
