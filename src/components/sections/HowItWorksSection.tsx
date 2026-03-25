import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

const steps = [
  {
    title: "1. Choose your language goals",
    description: "Set what matters most to you, from travel confidence to professional communication."
  },
  {
    title: "2. Practice with guided sessions",
    description: "Follow focused conversation modules built around practical scenarios and daily habits."
  },
  {
    title: "3. Improve with targeted feedback",
    description: "Receive clear, actionable insights after each session to keep progressing with confidence."
  }
];

export function HowItWorksSection() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="How It Works"
          title="A simple process that keeps your momentum"
          description="From setup to confident conversation, each step is designed to feel focused and manageable."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <article key={step.title} className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-lg font-semibold tracking-tight text-ink">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{step.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
