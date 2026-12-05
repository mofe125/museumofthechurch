import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import type { Slide } from "@/lib/gallery-slides";

export function GallerySlider({
  slides,
  label = "picture",
  className,
  intervalMs = 6500,
  stacked = false,
}: {
  slides: Slide[];
  label?: string;
  className?: string;
  intervalMs?: number;
  /** Put the dots above the caption, for narrow columns */
  stacked?: boolean;
}) {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [snaps, setSnaps] = React.useState<number[]>([]);
  const [paused, setPaused] = React.useState(false);

  React.useEffect(() => {
    if (!api) return;
    const select = () => setCurrent(api.selectedScrollSnap());
    setSnaps(api.scrollSnapList());
    select();
    const reInit = () => {
      setSnaps(api.scrollSnapList());
      select();
    };
    api.on("select", select);
    api.on("reInit", reInit);
    return () => {
      api.off("select", select);
      api.off("reInit", reInit);
    };
  }, [api]);

  React.useEffect(() => {
    if (!api || paused || slides.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => api.scrollNext(), intervalMs);
    return () => window.clearInterval(t);
  }, [api, paused, slides.length, intervalMs]);

  const active = slides[Math.min(current, slides.length - 1)] ?? slides[0];
  if (!active) return null;

  return (
    <div
      data-slider={label}
      className={cn("relative min-w-0", className)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <Carousel setApi={setApi} opts={{ loop: true, watchDrag: true }} aria-label={`${label} slider`}>
        <div className="relative overflow-hidden rounded-2xl border bg-navy shadow-soft">
          <CarouselContent>
            {slides.map((s, i) => (
              <CarouselItem key={s.title}>
                <img
                  src={s.img}
                  alt={s.alt}
                  loading={i === 0 ? "eager" : "lazy"}
                  className="aspect-[16/10] w-full object-cover md:aspect-[16/9]"
                />
              </CarouselItem>
            ))}
          </CarouselContent>

          <button
            type="button"
            onClick={() => api?.scrollPrev()}
            aria-label={`Previous ${label}`}
            className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-navy/75 text-white backdrop-blur-sm transition hover:bg-navy/80 md:left-5 md:h-11 md:w-11"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => api?.scrollNext()}
            aria-label={`Next ${label}`}
            className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-navy/75 text-white backdrop-blur-sm transition hover:bg-navy/80 md:right-5 md:h-11 md:w-11"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy/75 to-transparent" />
        </div>
      </Carousel>

      <div key={current} className={cn(
          "mt-5 grid gap-4",
          stacked ? "" : "md:grid-cols-[1fr_auto] md:items-start md:gap-10",
        )}>
        <div>
          <p className="eyebrow text-accent">{active.group}</p>
          <h3 className="display mt-2 text-2xl text-foreground md:text-3xl">{active.title}</h3>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">{active.caption}</p>
        </div>
        <div className={cn("flex items-center gap-3", stacked ? "order-first justify-between" : "md:flex-col md:items-end md:gap-2")}>
          <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
            {String(current + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
          </span>
          <div className="flex min-w-0 flex-wrap gap-1.5">
            {snaps.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Show ${slides[i]?.title ?? `picture ${i + 1}`}`}
                aria-current={i === current}
                onClick={() => api?.scrollTo(i)}
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  i === current ? "w-7 bg-accent" : "w-3 bg-border hover:bg-muted-foreground/50",
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
