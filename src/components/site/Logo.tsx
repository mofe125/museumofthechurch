import { Link } from "@tanstack/react-router";
import logoDark from "@/assets/museum_logo_dark.png.asset.json";
import logoLight from "@/assets/museum_logo_light.png.asset.json";

export function Logo({ tone = "dark", className = "h-14" }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <Link to="/" className="inline-flex shrink-0" aria-label="The Museum of the Church — home">
      <img
        src={tone === "light" ? logoLight.url : logoDark.url}
        alt="The Museum of the Church"
        className={`${className} w-auto`}
        width={560}
        height={379}
      />
    </Link>
  );
}
