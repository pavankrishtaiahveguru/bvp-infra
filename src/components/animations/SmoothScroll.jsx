"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger, lenisRef } from "@/lib/gsap";

// Set when the user goes back/forward, so the browser's restored scroll position wins.
let popped = false;

export default function SmoothScroll({ children }) {
  const pathname = usePathname();

  // Pin positions depend on final layout: refresh once fonts and images settle.
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    const onPop = () => { popped = true; };
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);
    window.addEventListener("popstate", onPop);
    return () => { window.removeEventListener("load", refresh); window.removeEventListener("popstate", onPop); };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Route changes: a new page starts at the top (unless it is a hash link or a
  // back/forward visit), Lenis re-syncs, and ScrollTrigger re-measures the new layout.
  useEffect(() => {
    const restore = popped;
    popped = false;
    if (!restore && !window.location.hash) {
      lenisRef.current?.scrollTo(0, { immediate: true, force: true });
      window.scrollTo(0, 0);
    }
    const id = requestAnimationFrame(() => {
      lenisRef.current?.resize();
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return children;
}
