import { createFileRoute } from "@tanstack/react-router";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { Check, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Callout } from "@/components/site/Section";
import { SponsorshipTiers } from "@/components/site/SponsorshipTiers";
import {
  COST_INCLUDES,
  ABUJA_COST_USD,
  DUBAI_COST_USD,
  SUPPORT_OPTIONS,
  TOTAL_COST_USD,
  formatUsdMillions,
  supportMailto,
} from "@/lib/site";
import facade from "@/assets/museum_golden_facade.jpg.asset.json";

export const Route = createFileRoute("/support")({
  head: () => ({
    meta: [
      { title: "Support the Vision | The Museum of the Church, Abuja" },
      {
        name: "description",
        content:
          "Help give Nigeria its first central museum of the faith. Donate, sponsor or partner with us to build The Museum of the Church in Abuja.",
      },
      { property: "og:title", content: "Support the Vision | The Museum of the Church" },
      { property: "og:description", content: "Donations, corporate sponsorship and church partnerships to build the museum in Abuja." },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/support" },
    ],
    links: [{ rel: "canonical", href: "/support" }],
  }),
  component: Support,
});

function Support() {
  useScrollReveal();
  return (
    <>
      <section className="relative overflow-hidden bg-navy text-navy-foreground" data-no-reveal>
        <img src={facade.url} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-10" />
        <div className="relative mx-auto max-w-6xl px-5 py-20 md:py-28">
          <p className="eyebrow text-gold">Support the vision</p>
          <h1 className="display mt-4 max-w-3xl text-5xl md:text-7xl">Be among the first to build it.</h1>
          <p className="mt-6 max-w-xl text-[0.95rem] leading-7 text-navy-muted">
            Nigeria has no central museum of its faith. Help us build one in Abuja, where every Nigerian,
            and the North especially, can see, feel and handle the story of the Church. Choose how you would
            like to stand with us, and email our team.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-5 md:grid-cols-3">
          {SUPPORT_OPTIONS.map((o) => (
            <article id={o.id} key={o.id} className="scroll-mt-24 flex flex-col rounded-2xl border bg-card p-7">
              <p className="eyebrow text-accent">{o.label}</p>
              <h2 className="mt-3 text-xl font-semibold text-foreground">{o.title}</h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{o.summary}</p>
              <ul className="mt-5 flex-1 space-y-2 border-t pt-5">
                {o.points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm text-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    {p}
                  </li>
                ))}
              </ul>
              <Button asChild variant="accent" className="mt-6">
                <a href={supportMailto(`Support: ${o.title}`, `I would like to support The Museum of the Church through ${o.title.toLowerCase()}.`)}><Mail /> Email us</a>
              </Button>
            </article>
          ))}
        </div>
        <SponsorshipTiers />
        <div className="mt-8 space-y-4">
          <Callout label="Our goal">
            {formatUsdMillions(TOTAL_COST_USD)} for two museums: {formatUsdMillions(ABUJA_COST_USD)} for
            Abuja and {formatUsdMillions(DUBAI_COST_USD)} for Dubai. Each budget covers{" "}
            {COST_INCLUDES.map((c) => c.toLowerCase()).join(", ")}.
          </Callout>
          <Callout label="How it works">
            Tell us how you would like to help. A member of the organising team will reply personally with
            next steps, giving details and recognition options. Nothing is charged through this website.
          </Callout>
        </div>
      </section>


    </>
  );
}
