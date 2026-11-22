import { Link } from "@tanstack/react-router";
import logoDark from "@/assets/museum_logo_dark.png.asset.json";
import logoLight from "@/assets/museum_logo_light.png.asset.json";
import { SITE } from "@/lib/site";

export function Logo({
  tone = "dark",
  className = "h-14",
  withTagline = false,
  align = "start",
}: {
  tone?: "dark" | "light";
  className?: string;
  withTagline?: boolean;
  align?: "start" | "end";
}) {
  return (
    <Link
      to="/"
      className={`inline-flex shrink-0 flex-col gap-0.5 ${align === "end" ? "items-end text-right" : "items-start"}`}
      aria-label={`The Museum of the Church — ${SITE.tagline}`}
    >
      <img
        src={tone === "light" ? logoLight.url : logoDark.url}
        alt="The Museum of the Church"
        className={`${className} w-auto`}
        width={560}
        height={379}
      />
      {withTagline && <Tagline tone={tone} className="max-w-[13rem] text-[0.72rem] md:max-w-none md:text-[0.85rem]" />}
    </Link>
  );
}

/* The slogan, set in the same display face as the section headings */
export function Tagline({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <span className={`display leading-tight ${tone === "light" ? "text-navy-foreground" : "text-foreground"} ${className}`}>
      {SITE.tagline}
    </span>
  );
}
