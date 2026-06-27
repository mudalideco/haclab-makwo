"use client";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--background)] px-4">
      <div className="mx-auto max-w-md text-center">
        <div className="mb-6 text-6xl">⚠️</div>
        <h1 className="font-heading text-2xl font-bold text-[var(--foreground)]">
          Something Went Wrong
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
          We encountered an unexpected error while loading this page.
          Please try again, or contact us if the issue persists.
        </p>
        {error.digest && (
          <p className="mt-2 text-xs text-[var(--muted)]">
            Error ID: {error.digest}
          </p>
        )}
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <button
            onClick={reset}
            className="rounded-xl bg-[var(--primary)] px-6 py-3 font-heading text-sm font-bold text-[var(--primary-foreground)] transition-all hover:brightness-110"
          >
            Try Again
          </button>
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
