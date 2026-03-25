import { FeatureCard } from "@/components/shared/FeatureCard";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

const features = [
  {
    title: "Interpretation Across Settings",
    description: "Provide in-person, phone, and video interpretation for healthcare, legal, court, and public service environments.",
    icon: "🧭"
  },
  {
    title: "Certified Document Translation",
    description: "Deliver accurate translations for official records, legal filings, medical documents, and institutional communications.",
    icon: "💬"
  },
  {
    title: "Reliable, Compliant Delivery",
    description: "Support sensitive communications with rigorous quality standards, confidentiality, and dependable turnaround.",
    icon: "📈"
  }
];

export function FeaturesSection() {
  return (
    <section className="bg-surface py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Services"
          title="Language services built for high-stakes communication"
          description="We help institutions communicate clearly across languages with professional support tailored to essential public-facing and regulated environments."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard key={feature.title} title={feature.title} description={feature.description} icon={feature.icon} />
          ))}
        </div>
      </Container>
    </section>
  );
}
