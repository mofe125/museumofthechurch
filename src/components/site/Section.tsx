import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
}) {
  const a = align === "center" ? "mx-auto text-center" : "";
  return (
    <div className={`max-w-2xl ${a}`}>
      <p className="eyebrow text-accent">{eyebrow}</p>
      <h2 className="display mt-4 text-4xl text-foreground md:text-5xl">{title}</h2>
      {intro && <p className="mt-5 text-[0.95rem] leading-7 text-muted-foreground">{intro}</p>}
    </div>
  );
}

/* Template-style callout: cream background with a green rule on the left */
export function Callout({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="rounded-xl border-l-4 border-accent bg-cream px-6 py-5 text-sm leading-7 text-foreground">
      <span className="font-semibold text-accent">{label}. </span>
      {children}
    </div>
  );
}

export type Milestone = { when: string; title: string; text: string; highlight?: boolean };

/* Template-style timeline: green label on the left, bold title, muted note */
export function Timeline({ items }: { items: Milestone[] }) {
  return (
    <ol className="space-y-4">
      {items.map((m) =>
        m.highlight ? (
          <li key={m.title} className="grid gap-2 rounded-2xl bg-navy px-6 py-6 text-navy-foreground md:grid-cols-[9rem_1fr] md:gap-6">
            <span className="text-lg font-bold text-accent">{m.when}</span>
            <div>
              <h3 className="text-lg font-semibold">{m.title}</h3>
              <p className="mt-1 text-sm leading-6 text-navy-muted">{m.text}</p>
            </div>
          </li>
        ) : (
          <li key={m.title} className="grid gap-2 rounded-2xl border bg-card px-6 py-6 md:grid-cols-[9rem_1fr] md:gap-6">
            <span className="text-lg font-bold text-accent">{m.when}</span>
            <div>
              <h3 className="text-lg font-semibold text-foreground">{m.title}</h3>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">{m.text}</p>
            </div>
          </li>
        ),
      )}
    </ol>
  );
}
