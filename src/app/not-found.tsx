import Link from "next/link";
import { Wrench } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--background)] px-4">
      <div className="mx-auto max-w-md text-center">
        <Wrench className="mx-auto mb-6 h-16 w-16 text-[var(--primary)]" />
        <h1 className="font-heading text-6xl font-bold text-[var(--primary)]">404</h1>
        <p className="mt-4 font-heading text-xl font-semibold text-[var(--foreground)]">
          Page Not Found
        </p>
        <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
          This page doesn&apos;t exist. Let us help you get back on the road.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="rounded-xl bg-[var(--primary)] px-6 py-3 font-heading text-sm font-bold text-[var(--primary-foreground)] transition-all hover:brightness-110"
          >
            Back to Home
          </Link>
          <a
            href="tel:+256700426891"
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-6 py-3 font-heading text-sm font-bold text-[var(--foreground)] transition-all hover:bg-[var(--secondary)]"
          >
            Call Makwo
          </a>
        </div>
      </div>
    </div>
  );
}
