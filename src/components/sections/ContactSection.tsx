"use client";

import { motion } from "framer-motion";
import { Phone, MapPin, Clock, MessageSquare, Send } from "lucide-react";
import { useState } from "react";

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    location: "",
    issue: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Construct WhatsApp message
    const msg = encodeURIComponent(
      `Hi Makwo! My name is ${formData.name}. I'm at ${formData.location} and my car issue is: ${formData.issue}. Please call me on ${formData.phone}.`
    );
    window.open(`https://wa.me/256700426891?text=${msg}`, "_blank");
    setSubmitted(true);
    setFormData({ name: "", phone: "", location: "", issue: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="border-t border-[var(--border)] bg-[var(--background)] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="font-heading text-xs font-bold uppercase tracking-widest text-[var(--primary)]">
              Get In Touch
            </span>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              We&apos;re Here to{" "}
              <span className="gradient-gold">Help</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
              Have a question about our services? Need a mechanic urgently?
              Reach out — we respond fast.
            </p>

            <div className="mt-8 space-y-6">
              {[
                {
                  icon: Phone,
                  label: "Call Us",
                  value: "+256 700 426 891",
                  href: "tel:+256700426891",
                },
                {
                  icon: MessageSquare,
                  label: "WhatsApp",
                  value: "+256 700 426 891",
                  href: "https://wa.me/256700426891",
                },
                {
                  icon: MapPin,
                  label: "Location",
                  value: "Kibuye, Entebbe Road, Makindye, Kampala",
                  href: null,
                },
                {
                  icon: Clock,
                  label: "Hours",
                  value: "24/7 — 365 days a year",
                  href: null,
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[var(--primary)]/10">
                      <Icon className="h-5 w-5 text-[var(--primary)]" />
                    </div>
                    <div>
                      <div className="text-xs font-medium uppercase tracking-wider text-[var(--muted)]">
                        {item.label}
                      </div>
                      {item.href ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-semibold text-[var(--foreground)] transition-colors hover:text-[var(--primary)]"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <div className="text-sm font-semibold text-[var(--foreground)]">
                          {item.value}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 md:p-8"
          >
            <h3 className="font-heading text-xl font-bold text-[var(--foreground)]">
              Send Us a Message
            </h3>
            <p className="mt-1 text-sm text-[var(--muted)]">
              We&apos;ll respond via WhatsApp within minutes.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-lg bg-[var(--primary)]/10 p-6 text-center">
                <Send className="mx-auto h-8 w-8 text-[var(--primary)]" />
                <p className="mt-2 font-heading text-base font-bold text-[var(--foreground)]">
                  Message Sent!
                </p>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  We&apos;ve opened WhatsApp to continue the conversation.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 text-sm text-[var(--primary)] hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-[var(--foreground)]"
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. John Ssali"
                    className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-4 py-2.5 text-sm text-[var(--foreground)] placeholder-[var(--muted)] transition-colors focus:border-[var(--primary)] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-[var(--foreground)]"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. 0700 123 456"
                    className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-4 py-2.5 text-sm text-[var(--foreground)] placeholder-[var(--muted)] transition-colors focus:border-[var(--primary)] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="location"
                    className="block text-sm font-medium text-[var(--foreground)]"
                  >
                    Your Location
                  </label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    required
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="e.g. Kololo, Kampala"
                    className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-4 py-2.5 text-sm text-[var(--foreground)] placeholder-[var(--muted)] transition-colors focus:border-[var(--primary)] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="issue"
                    className="block text-sm font-medium text-[var(--foreground)]"
                  >
                    Describe Your Issue
                  </label>
                  <textarea
                    id="issue"
                    name="issue"
                    rows={3}
                    required
                    value={formData.issue}
                    onChange={handleChange}
                    placeholder="e.g. My car is making a strange noise from the engine..."
                    className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-4 py-2.5 text-sm text-[var(--foreground)] placeholder-[var(--muted)] transition-colors focus:border-[var(--primary)] focus:outline-none resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-6 py-3 font-heading text-sm font-bold text-[var(--primary-foreground)] transition-all hover:brightness-110"
                >
                  <Send className="h-4 w-4" />
                  Send via WhatsApp
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
