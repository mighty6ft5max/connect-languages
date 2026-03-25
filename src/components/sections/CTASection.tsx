import { Container } from "@/components/shared/Container";

export function CTASection() {
  return (
    <section className="bg-ink py-20 sm:py-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Ready to make language learning consistent?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            Join Connect Languages and turn daily practice into confident communication.
          </p>
          <button className="mt-8 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-slate-200">
            Get Started Today
          </button>
        </div>
      </Container>
    </section>
  );
}
