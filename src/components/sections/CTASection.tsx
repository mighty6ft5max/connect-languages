import { Container } from "@/components/shared/Container";

export function CTASection() {
  return (
    <section className="bg-ink py-20 sm:py-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Need dependable interpretation or certified translation?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            Partner with Connect Languages for professional language access
            services delivered with accuracy, confidentiality, and care.
          </p>
          <a
            className="mt-8 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-slate-200"
            href="mailto:info@connectlanguages.com"
          >
            Contact Our Team
          </a>
        </div>
      </Container>
    </section>
  );
}
