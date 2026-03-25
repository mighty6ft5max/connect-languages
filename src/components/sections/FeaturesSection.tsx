import { FeatureCard } from "@/components/shared/FeatureCard";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

const features = [
  {
    title: "Personalized Learning Paths",
    description: "Get a roadmap that adapts to your goals, level, and daily progress.",
    icon: "🧭"
  },
  {
    title: "Guided Conversation Practice",
    description: "Practice speaking with contextual prompts that mirror real interactions.",
    icon: "💬"
  },
  {
    title: "Clear Progress Insights",
    description: "Track confidence, consistency, and milestones with focused analytics.",
    icon: "📈"
  }
];

export function FeaturesSection() {
  return (
    <section className="bg-surface py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Features"
          title="Everything you need to build real fluency"
          description="Connect Languages combines structure, practice, and feedback so every session moves you forward."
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
