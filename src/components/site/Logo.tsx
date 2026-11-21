import { Link } from "@tanstack/react-router";

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const color = tone === "light" ? "text-navy-foreground" : "text-foreground";
  return (
    <Link to="/" className={`group flex items-center gap-3 ${color}`} aria-label="The Museum of the Church — home">
      <svg viewBox="0 0 24 32" className="h-8 w-6 text-accent" aria-hidden="true">
        <path d="M11 0h2v9h7v2h-7v21h-2V11H4V9h7z" fill="currentColor" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="eyebrow text-[0.55rem] opacity-70">The</span>
        <span className="display text-xl italic">Museum</span>
        <span className="eyebrow text-[0.55rem] opacity-70">of the Church</span>
      </span>
    </Link>
  );
}
