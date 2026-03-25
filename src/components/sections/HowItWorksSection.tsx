import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

const steps = [
  {
    title: "1. Define the service need",
    description: "Share the language, setting, timeline, and service type required for your organization or case."
  },
  {
    title: "2. We assign the right support",
    description: "Our team coordinates qualified interpreters or translators based on the context, subject matter, and delivery requirements."
  },
  {
    title: "3. Deliver with precision",
    description: "Services are carried out with professionalism, discretion, and documentation standards appropriate to the engagement."
  }
];

export function HowItWorksSection() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Process"
          title="A clear and dependable service process"
          description="From intake to delivery, our approach is designed to support institutions that require accuracy, responsiveness, and trusted communication."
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
