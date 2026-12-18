"use client";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { DUR, EASE } from "@/lib/motion";
import TextReveal from "@/components/animations/TextReveal";
import Button from "@/components/ui/Button";
import { photos } from "@/data/projects";
import { SITE_URL } from "@/data/site";

// One dominant real BVP photograph (Phoenix IVY), headline overlapping its edge.
// Hidden states come from the shared CSS classes (.reveal, .tr-word, .img-mask), so the
// reduced-motion and no-JavaScript fallbacks already cover this section.
export default function AboutHero() {
  const root = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({ defaults: { ease: EASE.out } });
      tl.to(".ah-crumb", { y: 0, opacity: 1, duration: DUR.base }, 0)
        .fromTo(".tr-word", { yPercent: 110, opacity: 1 }, { yPercent: 0, duration: 1.2, ease: EASE.soft, stagger: 0.1 }, 0.15)
        .to(".ah-image", { clipPath: "inset(0% 0 0% 0)", duration: 1.5, ease: EASE.mask }, 0.45)
        .to(".ah-image .img-inner", { scale: 1, duration: 2.2, ease: EASE.mask }, 0.45)
        .to(".ah-desc", { y: 0, opacity: 1, duration: DUR.base }, 0.85)
        .to(".ah-cta, .ah-note, .ah-accent", { y: 0, opacity: 1, duration: DUR.base, stagger: 0.1 }, 1.1);
    });
    return () => mm.revert();
  }, { scope: root });

  const ld = SITE_URL && {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "About", item: `${SITE_URL}/about` },
    ],
  };

  return (
    <header ref={root} className="on-dark relative isolate flex flex-col overflow-hidden lg:min-h-[min(100svh,58rem)] lg:flex-row lg:items-center">
      {ld && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />}

      {/* Desktop: the photograph runs full height down the right; the headline overlaps its edge. */}
      <div className="ah-image img-mask relative order-2 mt-12 aspect-[4/3] sm:aspect-[16/10] lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:aspect-auto lg:w-[56%]">
        <div className="img-inner absolute inset-0">
          <Image
            src={photos.ivyWood}
            alt="Timber-ceilinged interior with glazed walls and a polished timber floor at Phoenix IVY"
            fill
            preload
            fetchPriority="high"
            sizes="(min-width:1024px) 56vw, 100vw"
            className="object-cover object-[50%_45%]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-dark/55 via-transparent via-30% to-transparent" />
          <div className="absolute inset-0 hidden bg-gradient-to-r from-dark via-dark/25 via-30% to-transparent lg:block" />
        </div>
      </div>
      <span className="ah-accent reveal pointer-events-none absolute right-[calc(56%-2px)] top-[22%] hidden h-32 w-1 bg-gradient-to-b from-accent-light to-accent lg:block" aria-hidden="true" />
      <p className="ah-note reveal t-label absolute bottom-3 left-[var(--gutter)] z-10 bg-dark/80 px-3 py-1.5 text-on-dark lg:bottom-4 lg:left-auto lg:right-[var(--gutter)]">Phoenix IVY, project photograph</p>

      <div className="container-custom relative z-10 order-1 pb-0 pt-32 lg:py-40">
        <div className="lg:max-w-[62%]">
          <nav aria-label="Breadcrumb" className="ah-crumb reveal">
            <ol className="t-label flex items-center gap-3 text-on-dark-muted">
              <li><Link href="/" className="transition-colors hover:text-white">Home</Link></li>
              <li aria-hidden="true" className="h-px w-6 bg-accent-light" />
              <li aria-current="page" className="text-white">About</li>
            </ol>
          </nav>

          <TextReveal as="h1" scroll={false} className="t-display mt-8 text-white" lines={["One team.", "One vision.", "Built with precision."]} />

          <p className="ah-desc reveal t-body mt-8 max-w-[34rem] text-on-dark-muted lg:max-w-md">
            BVP Infra Projects plans, coordinates and builds workplaces through integrated civil works, interiors, services and finishing, from first concept to final handover.
          </p>
          <div className="ah-cta reveal mt-10"><Button href="/projects">Explore Our Projects</Button></div>
        </div>
      </div>
    </header>
  );
}
