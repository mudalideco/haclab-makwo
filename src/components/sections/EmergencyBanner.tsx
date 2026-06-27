"use client";

import { Phone } from "lucide-react";

export function EmergencyBanner() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-[var(--primary)]/30 bg-[var(--background)]/95 backdrop-blur-md md:hidden">
      <a
        href="tel:+256700426891"
        className="flex items-center justify-center gap-2 px-4 py-3"
      >
        <span className="relative flex h-3 w-3">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--warning)] opacity-75" />
          <span className="relative inline-flex h-3 w-3 rounded-full bg-[var(--warning)]" />
        </span>
        <span className="font-heading text-sm font-bold text-[var(--foreground)]">
          24/7 Emergency Service
        </span>
        <Phone className="h-4 w-4 text-[var(--primary)]" />
        <span className="text-sm font-semibold text-[var(--primary)]">
          Call Now
        </span>
      </a>
    </div>
  );
}
