import { Link } from "@tanstack/react-router";
import logoDark from "@/assets/museum_logo_dark.png.asset.json";
import logoLight from "@/assets/museum_logo_light.png.asset.json";
import { SITE } from "@/lib/site";

export function Logo({
  tone = "dark",
  className = "h-14",
  withTagline = false,
}: {
  tone?: "dark" | "light";
  className?: string;
  withTagline?: boolean;
}) {
  return (
    <Link
      to="/"
      className="inline-flex shrink-0 flex-col gap-1"
      aria-label={`The Museum of the Church — ${SITE.tagline}`}
    >
      <img
        src={tone === "light" ? logoLight.url : logoDark.url}
        alt="The Museum of the Church"
        className={`${className} w-auto`}
        width={560}
        height={379}
      />
      {withTagline && (
        <span className="font-display text-[0.8rem] italic text-muted-foreground md:text-[0.95rem]">
          {SITE.tagline}
        </span>
      )}
    </Link>
  );
}
