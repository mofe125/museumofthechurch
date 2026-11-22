import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "./Logo";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/vision", label: "The Vision" },
  { to: "/galleries", label: "Galleries" },
  { to: "/support", label: "Support" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-6 px-5">
        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-sm font-semibold text-foreground" }}
              activeOptions={{ exact: true }}
            >
              {n.label}
            </Link>
          ))}
          <Button asChild variant="accent" size="sm" className="rounded-full px-5">
            <Link to="/support">Support the vision</Link>
          </Button>
        </nav>
        <button
          className="order-first flex h-10 w-10 items-center justify-center rounded-full border md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
        {/* Small logo in the top right corner */}
        <Logo withTagline align="end" className="h-10 md:h-12" />
      </div>
      {open && (
        <nav className="border-t bg-background px-5 pb-6 pt-2 md:hidden">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              onClick={() => setOpen(false)}
              className="block border-b py-4 text-base text-foreground"
              activeProps={{ className: "block border-b py-4 text-base font-semibold text-accent" }}
              activeOptions={{ exact: true }}
            >
              {n.label}
            </Link>
          ))}
          <Button asChild variant="accent" size="xl" className="mt-5 w-full">
            <Link to="/support" onClick={() => setOpen(false)}>
              Support the vision
            </Link>
          </Button>
        </nav>
      )}
    </header>
  );
}
