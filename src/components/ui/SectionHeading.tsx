import { SplitReveal } from "@/components/primitives/SplitReveal";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export function SectionHeading({
  title,
  subtitle,
  centered = true,
  className = "",
}: SectionHeadingProps) {
  return (
    <div
      className={`mb-12 md:mb-16 ${centered ? "text-center" : ""} ${className}`}
    >
      <h2
        className={`font-heading text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl lg:text-[clamp(2.5rem,5vw,4rem)]`}
      >
        <SplitReveal type="words" stagger={0.05} duration={0.5}>
          {title}
        </SplitReveal>
      </h2>
      {subtitle && (
        <p className="mx-auto mt-4 max-w-2xl text-base text-[var(--muted)] sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
