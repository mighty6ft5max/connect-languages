import { Container } from "@/components/shared/Container";

const footerLinks = ["Services", "Industries", "Contact"];

export function FooterSection() {
  return (
    <footer className="border-t border-slate-200 bg-white py-8">
      <Container>
        <div className="flex flex-col items-center justify-between gap-4 text-sm text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} Connect Languages. All rights reserved.</p>
          <nav className="flex items-center gap-6">
            {footerLinks.map((link) => (
              <a key={link} href="#" className="transition-colors hover:text-ink">
                {link}
              </a>
            ))}
          </nav>
        </div>
      </Container>
    </footer>
  );
}
