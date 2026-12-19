"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { finishPreloader } from "@/lib/preloader";

// Latest moment (ms since navigation started) to wait for fonts and images.
const MAX_WAIT = 6000;

// Set when the preloader completes; sessionStorage lasts as long as the tab does.
const SEEN_KEY = "bvp-preloader-seen";

// Runs while the HTML is parsed, so a repeat load never paints the overlay.
const SKIP_SCRIPT = `try{if(sessionStorage.getItem("${SEEN_KEY}"))document.documentElement.setAttribute("data-preloader-seen","")}catch(e){}`;

// Storage can throw when the browser blocks it; then the preloader just shows.
const hasSeen = () => {
  try { return Boolean(sessionStorage.getItem(SEEN_KEY)); } catch { return false; }
};
const markSeen = () => {
  try { sessionStorage.setItem(SEEN_KEY, "1"); } catch {}
};

// First-visit overlay, once per browser session. It lives in the root layout, so it is server-rendered into
// the first paint and never remounts on client-side navigation. Styles, including
// the no-JS / stalled-JS failsafe, are under "Preloader" in globals.css.
export default function Preloader() {
  const root = useRef(null);
  const [done, setDone] = useState(false);

  useGSAP((context, contextSafe) => {
    // Already shown in this session: release the entrance animations and unmount.
    if (hasSeen()) {
      finishPreloader();
      setDone(true);
      return;
    }

    const el = root.current;
    const html = document.documentElement;
    let cancelled = false;
    let timer;

    const unlock = () => html.removeAttribute("data-preloading");
    const remove = () => {
      markSeen();
      unlock();
      finishPreloader();
      setDone(true);
    };
    const cleanup = () => {
      cancelled = true;
      clearTimeout(timer);
      window.removeEventListener("load", onLoad);
      unlock();
    };

    // Real readiness: the window has loaded and fonts are in, or MAX_WAIT passed.
    let onLoad;
    const loaded = new Promise((resolve) => {
      onLoad = resolve;
      if (document.readyState === "complete") resolve();
      else window.addEventListener("load", onLoad, { once: true });
    });
    const timeout = new Promise((resolve) => {
      timer = setTimeout(resolve, Math.max(0, MAX_WAIT - performance.now()));
    });
    const ready = Promise.race([Promise.all([loaded, document.fonts?.ready]), timeout]);

    // JS arrived so late that the CSS failsafe already revealed the page.
    if (getComputedStyle(el).visibility === "hidden") {
      timeout.then(() => !cancelled && remove());
      finishPreloader();
      return cleanup;
    }

    html.setAttribute("data-preloading", "");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      ready.then(contextSafe(() => {
        if (cancelled) return;
        unlock();
        finishPreloader();
        gsap.to(el, { autoAlpha: 0, duration: 0.2, onComplete: remove });
      }));
      return cleanup;
    }

    let isReady = false;
    let isHolding = false;
    // On a slow connection the CSS fallback has already shown the content.
    const alreadyShown = Number(getComputedStyle(el.querySelector(".preloader-content")).opacity) > 0.01;

    const tl = gsap.timeline({ defaults: { ease: "power3.out" }, onComplete: remove });
    const release = () => { if (isReady && isHolding) tl.play(); };

    if (!alreadyShown) {
      gsap.set(".preloader-content", { opacity: 1, animation: "none" });
      gsap.set(".preloader-ambient", { animation: "none" });
      tl.fromTo(".preloader-ambient", { opacity: 0 }, { opacity: 1, duration: 1.2, ease: "power1.inOut" }, 0)
        .fromTo(".preloader-logo", { scale: 0.96, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.1, ease: "power2.out" }, 0.2)
        .fromTo(".preloader-name-text", { yPercent: 105 }, { yPercent: 0, duration: 0.9, ease: "power4.out" }, 0.65)
        .fromTo(".preloader-tagline", { opacity: 0 }, { opacity: 1, duration: 0.7, ease: "power1.out" }, 1)
        .fromTo(".preloader-track", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out" }, 1.15);
    }

    // Hold here (the line keeps sweeping) until the page is actually ready.
    tl.addLabel("exit", ">+0.1")
      .addPause("exit", () => { isHolding = true; release(); })
      .set(".preloader-sweep", { animation: "none" }, "exit")
      .fromTo(".preloader-sweep", { xPercent: -100 }, { xPercent: 0, duration: 0.45, ease: "power2.inOut", immediateRender: false }, "exit")
      .to(".preloader-content", { y: -12, opacity: 0, duration: 0.5, ease: "power2.in" }, "exit+=0.45")
      .call(() => { unlock(); finishPreloader(); }, null, "exit+=0.85")
      .to(el, { autoAlpha: 0, duration: 0.75, ease: "power2.inOut" }, "exit+=0.85");

    ready.then(() => {
      if (cancelled) return;
      isReady = true;
      release();
    });

    return cleanup;
  }, { scope: root });

  // Slow background drift. It depends on `done` so the endless tweens are reverted
  // once the overlay is gone: this component stays mounted after returning null.
  useGSAP(() => {
    if (done) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const drift = (target, to, duration) =>
        gsap.to(target, { ...to, duration, ease: "sine.inOut", repeat: -1, yoyo: true, force3D: true })
          .progress(0.25); // start mid-swing, already moving
      drift(".preloader-light-blue", { xPercent: 10, yPercent: 7 }, 9);
      drift(".preloader-light-green", { xPercent: -9, yPercent: -8 }, 11);
      drift(".preloader-light-deep", { xPercent: -7, yPercent: 9 }, 13);
      drift(".preloader-reflection", { xPercent: 35 }, 10);
    });
    return () => mm.revert();
  }, { scope: root, dependencies: [done], revertOnUpdate: true });

  if (done) return null;

  return (
    <>
      {/* Executable only in the server HTML; inert text if React ever renders it on the client. */}
      <script
        type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: SKIP_SCRIPT }}
      />
      <div ref={root} className="preloader" aria-hidden="true" data-lenis-prevent>
        <div className="preloader-ambient">
          <span className="preloader-light preloader-light-blue" />
          <span className="preloader-light preloader-light-green" />
          <span className="preloader-light preloader-light-deep" />
          <span className="preloader-reflection" />
          <span className="preloader-vignette" />
          <span className="preloader-grain" />
        </div>
        <div className="preloader-content">
          <div className="preloader-logo">
            <Image src="/logo/bvp-logo.svg" alt="" width={1536} height={1024} preload unoptimized />
          </div>
          <p className="preloader-name">
            <span className="preloader-name-text">BVP Infra</span>
          </p>
          <p className="preloader-tagline">Building possibilities.</p>
          <div className="preloader-track">
            <span className="preloader-sweep" />
          </div>
        </div>
      </div>
    </>
  );
}
