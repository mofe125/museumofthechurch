import { Link } from "@tanstack/react-router";
import { SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between">
        <p className="eyebrow text-foreground">
          The Museum of the Church <span className="mx-3 text-accent">•</span> Abuja, Nigeria
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
          <Link to="/vision" className="hover:text-foreground">The Vision</Link>
          <Link to="/galleries" className="hover:text-foreground">Galleries</Link>
          <Link to="/support" className="hover:text-foreground">Support</Link>
          <a href={`mailto:${SITE.email}`} className="hover:text-foreground">{SITE.email}</a>
        </div>
      </div>
      <p className="mx-auto max-w-6xl px-5 pb-8 text-[0.7rem] text-muted-foreground">
        A proposed museum. Images are architectural concepts and may change as the design develops.
      </p>
    </footer>
  );
}
