type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
  invert?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  invert = false,
}: SectionHeadingProps) {
  const alignment = align === "center" ? "mx-auto text-center" : "";
  const textColor = invert ? "text-white" : "text-[var(--color-ink)]";
  const descriptionColor = invert ? "text-white/[0.72]" : "text-[var(--color-muted)]";

  return (
    <div className={`max-w-3xl ${alignment}`}>
      <span className="inline-flex rounded-full border border-[color:rgba(74,67,242,0.18)] bg-[color:rgba(74,67,242,0.08)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-accent)]">
        {eyebrow}
      </span>
      <h2 className={`mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl ${textColor}`}>
        {title}
      </h2>
      <p className={`mt-4 text-pretty text-base leading-8 sm:text-lg ${descriptionColor}`}>
        {description}
      </p>
    </div>
  );
}
