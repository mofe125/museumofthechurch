import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SPONSORSHIP_TIERS, sponsorshipAmount, supportMailto } from "@/lib/site";

export function SponsorshipTiers() {
  return (
    <div className="mt-12 border-t pt-10" data-sponsorship-tiers>
      <p className="eyebrow text-accent">Sponsorship tiers</p>
      <h2 className="display mt-3 text-3xl text-foreground md:text-4xl">Build a legacy of faith</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {SPONSORSHIP_TIERS.map((tier, index) => (
          <article
            id={tier.id}
            key={tier.id}
            className={`flex min-w-0 scroll-mt-24 flex-col rounded-lg border p-6 ${index === 0 ? "border-gold/50 bg-navy text-navy-foreground" : "bg-card text-card-foreground"}`}
          >
            <h3 className="text-lg font-semibold">{tier.name}</h3>
            <p className={`display mt-5 text-4xl ${index === 0 ? "text-gold" : "text-accent"}`}>
              ₦{(tier.amountNgn / 1_000_000).toLocaleString("en-NG")} million
            </p>
            <p className={`mt-2 min-h-6 text-sm ${index === 0 ? "text-navy-muted" : "text-muted-foreground"}`}>
              {tier.andAbove ? "and above" : "Sponsorship contribution"}
            </p>
            <p className={`mt-5 flex-1 text-sm leading-6 ${index === 0 ? "text-navy-muted" : "text-muted-foreground"}`}>
              {tier.summary}
            </p>
            <Button asChild variant={index === 0 ? "accent" : "outline"} className="mt-6 w-full">
              <a href={supportMailto(
                `Sponsorship: ${tier.name}`,
                `I would like to support The Museum of the Church as a ${tier.name} with a sponsorship contribution of ${sponsorshipAmount(tier)}. Please share the next steps.`,
              )}>
                <Mail /> Enquire about sponsorship
              </a>
            </Button>
          </article>
        ))}
      </div>
    </div>
  );
}