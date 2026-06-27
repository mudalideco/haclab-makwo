"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { Phone, CalendarCheck } from "lucide-react";
import { MagneticButton } from "@/components/primitives/MagneticButton";

export function HeroSection() {
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax background
      gsap.to(bgRef.current, {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: bgRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Content entrance
      const animItems = contentRef.current?.querySelectorAll(".anim-item");
      if (animItems && animItems.length > 0) {
        gsap.from(animItems, {
          y: 60,
          opacity: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power4.out",
          delay: 0.3,
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      {/* Background Image */}
      <div ref={bgRef} className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1920&q=80"
          alt="Professional mechanic working on a car engine"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/95 via-[#0A0A0A]/80 to-[#0A0A0A]/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto max-w-7xl px-4 pt-24 pb-20 sm:px-6 lg:px-8"
      >
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="anim-item mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--primary)]/30 bg-[var(--primary)]/10 px-4 py-1.5">
            <span className="h-2 w-2 rounded-full bg-[var(--success)] animate-pulse" />
            <span className="text-sm font-medium text-[var(--primary)]">
              24/7 Mobile Service — We Come to You
            </span>
          </div>

          {/* Headline */}
          <h1 className="anim-item font-heading text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-[clamp(3rem,6vw,5rem)]">
            Your Car.{" "}
            <span className="gradient-gold">Your Location.</span>
            <br />
            Our Mechanics.
          </h1>

          {/* Subheadline */}
          <p className="anim-item mt-6 max-w-xl text-lg leading-relaxed text-[var(--muted)] sm:text-xl">
            Kampala&apos;s trusted mobile auto repair service — we come to you,
            24/7. No towing needed, no waiting rooms, no surprises.
          </p>

          {/* CTA Buttons */}
          <div className="anim-item mt-8 flex flex-wrap gap-4">
            <MagneticButton
              as="a"
              href="https://wa.me/256700426891"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-6 py-3.5 font-heading text-base font-bold text-[var(--primary-foreground)] transition-all hover:brightness-110"
            >
              <CalendarCheck className="h-5 w-5" />
              Book a Mechanic
            </MagneticButton>
            <MagneticButton
              as="a"
              href="tel:+256700426891"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-6 py-3.5 font-heading text-base font-bold text-[var(--foreground)] transition-all hover:bg-[var(--secondary)]"
            >
              <Phone className="h-5 w-5" />
              Call Now
            </MagneticButton>
          </div>

          {/* Trust Badges */}
          <div className="anim-item mt-12 flex flex-wrap gap-8">
            {[
              { label: "7+ Years", sub: "Est. 2018" },
              { label: "500+ Cars", sub: "Serviced" },
              { label: "24/7", sub: "Always Available" },
              { label: "Kampala-wide", sub: "Coverage" },
            ].map((badge) => (
              <div key={badge.label} className="text-center">
                <div className="font-heading text-lg font-bold text-[var(--primary)]">
                  {badge.label}
                </div>
                <div className="text-xs text-[var(--muted)]">{badge.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
