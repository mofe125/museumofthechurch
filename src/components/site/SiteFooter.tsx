import { Link } from "@tanstack/react-router";
import { SITE } from "@/lib/site";
import { Logo, Tagline } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-4">
          <Logo tone="light" className="h-20" />
          <Tagline tone="light" className="whitespace-nowrap text-[0.72rem] md:text-xl" />
          <p className="display text-base text-navy-foreground md:text-lg">
            A proposed museum <span className="mx-2 text-gold">·</span> Abuja, Nigeria
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-navy-muted">
          <Link to="/vision" className="hover:text-navy-foreground">The Vision</Link>
          <Link to="/galleries" className="hover:text-navy-foreground">Galleries</Link>
          <Link to="/support" className="hover:text-navy-foreground">Support</Link>
          <a href={`mailto:${SITE.email}`} className="text-gold hover:text-navy-foreground">{SITE.email}</a>
        </div>
      </div>
      <div className="mx-auto max-w-6xl space-y-3 border-t border-navy-foreground/10 px-5 py-6 text-[0.7rem] text-navy-muted">
        <p className="text-sm text-navy-foreground">{SITE.ideaCredit}</p>
        <p>Images are architectural concepts and may change as the design develops.</p>
      </div>
    </footer>
  );
}
