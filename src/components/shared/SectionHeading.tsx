type SectionHeadingProps = Readonly<{
  eyebrow?: string;
  title: string;
  description: string;
  centered?: boolean;
}>;

export function SectionHeading({ eyebrow, title, description, centered = true }: SectionHeadingProps) {
  return (
    <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow ? (
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
      ) : null}
      <h2 className="text-balance text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{title}</h2>
      <p className="mt-4 text-pretty text-base leading-relaxed text-muted sm:text-lg">{description}</p>
    </div>
  );
}
