import { createFileRoute } from "@tanstack/react-router";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { useState, type FormEvent } from "react";
import { Check, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Callout } from "@/components/site/Section";
import {
  COST_INCLUDES,
  COST_PER_MUSEUM_USD,
  SITE,
  SUPPORT_OPTIONS,
  TOTAL_COST_USD,
  formatUsdMillions,
  supportMailto,
  type SupportOption,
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
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/support" },
    ],
    links: [{ rel: "canonical", href: "/support" }],
  }),
  component: Support,
});

function Support() {
  useScrollReveal();
  const [type, setType] = useState<SupportOption["id"]>("donation");
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const option = SUPPORT_OPTIONS.find((o) => o.id === type);
    const body = [
      `Name: ${f.get("name")}`,
      `Email: ${f.get("email")}`,
      `Phone: ${f.get("phone") || "-"}`,
      `Organisation / church: ${f.get("org") || "-"}`,
      `Interested in: ${option?.title}`,
      "",
      String(f.get("message") || ""),
    ].join("\n");
    window.location.href = supportMailto(`Support: ${option?.title}, from ${f.get("name")}`, body);
    setSent(true);
  }

  return (
    <>
      <section className="relative overflow-hidden bg-navy text-navy-foreground" data-no-reveal>
        <img src={facade.url} alt="" aria-hidden="true" className="animate-slow-zoom absolute inset-0 h-full w-full object-cover opacity-15" />
        <div className="relative mx-auto max-w-6xl px-5 py-20 md:py-28">
          <p className="eyebrow text-gold">Support the vision</p>
          <h1 className="display mt-4 max-w-3xl text-5xl md:text-7xl">Be among the first to build it.</h1>
          <p className="mt-6 max-w-xl text-[0.95rem] leading-7 text-navy-muted">
            Nigeria has no central museum of its faith. Help us build one in Abuja, where every Nigerian,
            and the North especially, can see, feel and handle the story of the Church. Choose how you would
            like to stand with us, and our team will be in touch.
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
              <Button
                variant={type === o.id ? "accent" : "outline"}
                className="mt-6 rounded-full"
                onClick={() => {
                  setType(o.id);
                  document.getElementById("pledge")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Choose {o.title.toLowerCase()}
              </Button>
            </article>
          ))}
        </div>
        <div className="mt-8 space-y-4">
          <Callout label="Our goal">
            {formatUsdMillions(TOTAL_COST_USD)} for two museums: {formatUsdMillions(COST_PER_MUSEUM_USD)} for
            Abuja and {formatUsdMillions(COST_PER_MUSEUM_USD)} for Dubai. Each budget covers{" "}
            {COST_INCLUDES.map((c) => c.toLowerCase()).join(", ")}.
          </Callout>
          <Callout label="How it works">
            Tell us how you would like to help. A member of the organising team will reply personally with
            next steps, giving details and recognition options. Nothing is charged through this website.
          </Callout>
        </div>
      </section>

      <section id="pledge" className="scroll-mt-20 bg-cream py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="eyebrow text-accent">Get in touch</p>
            <h2 className="display mt-4 text-4xl text-foreground md:text-5xl">Tell us how you'd like to help</h2>
            <p className="mt-5 text-sm leading-7 text-muted-foreground">
              This opens an email to our team with your details filled in. You can also write to us directly.
            </p>
            <a href={`mailto:${SITE.email}`} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-foreground">
              <Mail className="h-4 w-4 text-accent" /> {SITE.email}
            </a>
          </div>

          <form onSubmit={onSubmit} className="space-y-5 rounded-2xl border bg-card p-6 shadow-soft md:p-8">
            <fieldset>
              <legend className="mb-3 text-sm font-medium text-foreground">I'm interested in</legend>
              <div className="grid gap-2 sm:grid-cols-3">
                {SUPPORT_OPTIONS.map((o) => (
                  <button
                    type="button"
                    key={o.id}
                    onClick={() => setType(o.id)}
                    aria-pressed={type === o.id}
                    className={`rounded-xl border px-3 py-3 text-left text-sm transition-colors ${
                      type === o.id ? "border-accent bg-accent/10 font-semibold text-foreground" : "text-muted-foreground hover:border-foreground/30"
                    }`}
                  >
                    {o.title}
                  </button>
                ))}
              </div>
            </fieldset>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Full name</Label>
                <Input id="name" name="name" required autoComplete="name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" required autoComplete="email" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone (optional)</Label>
                <Input id="phone" name="phone" type="tel" autoComplete="tel" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="org">Organisation or church (optional)</Label>
                <Input id="org" name="org" autoComplete="organization" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" name="message" rows={4} placeholder="A few words about how you'd like to support the museum" />
            </div>
            <Button type="submit" variant="accent" size="xl" className="w-full">
              Send my interest
            </Button>
            {sent && (
              <p className="text-center text-sm text-accent" role="status">
                Thank you. Your email app should now be open with your message ready to send.
              </p>
            )}
          </form>
        </div>
      </section>
    </>
  );
}
