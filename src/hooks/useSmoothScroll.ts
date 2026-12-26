import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ANCHOR_OFFSET = -72;

export function useSmoothScroll(enabled = true) {
  useEffect(() => {
    if (!enabled || typeof window === "undefined") return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    // Sync Lenis scroll updates with GSAP ScrollTrigger
    const handleLenisScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on("scroll", handleLenisScroll);

    const updateRaf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateRaf);
    gsap.ticker.lagSmoothing(0);

    // Smooth anchor navigation for in-page links
    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;

      if (href === "#home" || href === "#top") {
        event.preventDefault();
        lenis.scrollTo(0, { duration: 1.05 });
        return;
      }

      const section = document.querySelector<HTMLElement>(href);
      if (!section) return;

      event.preventDefault();
      lenis.scrollTo(section, {
        offset: ANCHOR_OFFSET,
        duration: 1.05,
      });
    };

    document.addEventListener("click", handleAnchorClick);
    ScrollTrigger.refresh();

    // Handle initial hash navigation when arriving from another page (e.g. /pricing -> /#contact)
    let hashTimer: number | undefined;
    if (window.location.hash) {
      const targetEl = document.querySelector<HTMLElement>(window.location.hash);
      if (targetEl) {
        hashTimer = window.setTimeout(() => {
          lenis.scrollTo(targetEl, {
            offset: ANCHOR_OFFSET,
            duration: 0.85,
          });
        }, 120);
      }
    }

    return () => {
      if (hashTimer !== undefined) {
        window.clearTimeout(hashTimer);
      }
      document.removeEventListener("click", handleAnchorClick);
      lenis.off("scroll", handleLenisScroll);
      gsap.ticker.remove(updateRaf);
      lenis.destroy();
    };
  }, [enabled]);
}
