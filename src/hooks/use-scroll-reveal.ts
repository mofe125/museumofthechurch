import { useEffect } from "react";

// Blocks that fade up as they scroll into view. Sections marked data-no-reveal keep their own motion.
const AUTO_SELECTOR = "main section > div > h2, main section > div > div > h2";

/**
 * Fades page blocks in as they scroll into view. Content already on screen is left alone, so nothing flickers on load.
 * Call it inside each page component: its effect then runs after that page has hydrated, so the classes it adds never clash with the server HTML.
 */
export function useScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const main = document.querySelector("main");
    if (!main) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-revealed");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.01 },
    );

    const seen = new WeakSet<Element>();
    let count = 0;

    // Prepares one block: hidden, then revealed when it scrolls in. Returns false when it was skipped.
    const prepare = (el: HTMLElement, vh: number) => {
      if (seen.has(el)) return false;
      seen.add(el);
      if (el.closest("[data-no-reveal]")) return false;
      if (el.getBoundingClientRect().top < vh * 0.92) return false;
      const siblings = el.parentElement ? Array.from(el.parentElement.children) : [];
      const i = Math.max(0, siblings.indexOf(el));
      el.style.setProperty("--reveal-delay", `${Math.min(i, 5) * 90}ms`);
      el.classList.add("reveal");
      io.observe(el);
      return true;
    };

    const scan = () => {
      const vh = window.innerHeight;
      // Blocks the page asks for by name (data-reveal="left" or "right") are always animated.
      main.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => prepare(el, vh));
      main.querySelectorAll<HTMLElement>(AUTO_SELECTOR).forEach((el) => {
        if (count >= 3) return;
        if (prepare(el, vh)) count += 1;
      });
    };

    scan();
    const mo = new MutationObserver(scan);
    mo.observe(main, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
}
