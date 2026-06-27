import { Container } from "@/components/shared/Container";

const LOGO_PUBLIC_ID = "connect-languages/app/logo_ayidy5";
const logoUrl = `https://res.cloudinary.com/maxime-associates/image/upload/h_96,f_auto,q_auto/${LOGO_PUBLIC_ID}.png`;

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-slate-100 bg-white py-20 sm:py-28">
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <img
            src={logoUrl}
            alt="Connect Languages"
            width={96}
            height={96}
            className="mx-auto mb-6 h-24 w-auto"
          />
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">Connect Languages</p>
          <h1 className="text-balance mt-6 text-4xl font-semibold tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Trusted language access for critical services and institutions.
          </h1>
          <p className="text-pretty mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Connect Languages delivers professional interpretation and certified translation for hospitals, courts,
            legal systems, and public agencies where accuracy, confidentiality, and compliance matter most.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button className="w-full rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 sm:w-auto">
              Request Language Services
            </button>
            <button className="w-full rounded-xl border border-slate-300 px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-slate-50 sm:w-auto">
              View Service Process
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
