type FeatureCardProps = Readonly<{
  title: string;
  description: string;
  icon: string;
}>;

export function FeatureCard({ title, description, icon }: FeatureCardProps) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-xl">{icon}</div>
      <h3 className="mt-5 text-xl font-semibold tracking-tight text-ink">{title}</h3>
      <p className="mt-3 text-base leading-relaxed text-muted">{description}</p>
    </article>
  );
}
