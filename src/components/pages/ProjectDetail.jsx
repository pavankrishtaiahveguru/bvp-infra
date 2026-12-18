"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { lenisRef } from "@/lib/gsap";
import RevealGrid from "@/components/animations/RevealGrid";
import StageBadge from "@/components/ui/StageBadge";
import { STAGES } from "@/data/projects";

// One project: heading, stage summary, masonry of every supplied photograph and a
// native <dialog> lightbox (focus trap, Escape and focus return come from the browser).
export default function ProjectDetail({ project }) {
  const { slug, name, client, scope, images } = project;
  const [open, setOpen] = useState(null);
  const dialog = useRef(null);
  const counts = images.reduce((a, i) => ((a[i.stage] = (a[i.stage] || 0) + 1), a), {});

  useEffect(() => {
    const d = dialog.current;
    if (open !== null && !d.open) { d.showModal(); lenisRef.current?.stop(); }
    if (open === null && d.open) d.close();
  }, [open]);

  const step = (n) => setOpen((o) => (o + n + images.length) % images.length);
  const cur = open !== null ? images[open] : null;

  return (
    <article id={slug} className="scroll-mt-24 border-t border-border py-12 lg:py-16" aria-labelledby={`${slug}-h`}>
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <h3 id={`${slug}-h`} className="t-subheading text-[1.75rem] text-foreground lg:text-[2.25rem]">{name}</h3>
          <p className="t-body mt-2 text-muted">{scope} · {client}</p>
        </div>
        <ul className="flex flex-wrap content-start gap-2 lg:col-span-7 lg:justify-end" aria-label={`Photograph types for ${name}`}>
          {Object.entries(counts).map(([stage, n]) => (
            <li key={stage} className="t-label flex items-center gap-2 border border-border px-3 py-1.5 text-foreground"><span className="tabular font-semibold">{n}</span>{STAGES[stage].label}</li>
          ))}
        </ul>
      </div>

      <RevealGrid as="ul" className="mt-8 columns-2 gap-4 md:columns-3 xl:columns-4" deps={slug}>
        {images.map((im, i) => (
          <li key={im.src} className="reveal mb-4 break-inside-avoid">
            <button type="button" onClick={() => setOpen(i)} className="group relative block w-full overflow-hidden bg-dark-secondary text-left" aria-label={`Open photograph: ${im.alt}. ${STAGES[im.stage].label}`}>
              <Image src={im.src} alt="" width={im.w} height={im.h} sizes="(min-width:1280px) 24vw, (min-width:768px) 32vw, 48vw" className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.03]" />
              <StageBadge stage={im.stage} className="absolute bottom-2 left-2" />
            </button>
          </li>
        ))}
      </RevealGrid>

      <dialog
        ref={dialog}
        data-lenis-prevent
        aria-label={`${name} photographs`}
        onClose={() => { setOpen(null); lenisRef.current?.start(); }}
        onClick={(e) => e.target === dialog.current && setOpen(null)}
        onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
        className="m-auto w-[min(96vw,1200px)] max-w-none bg-dark p-0 text-on-dark backdrop:bg-dark-deep/90"
      >
        {cur && (
          <div className="flex flex-col">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 sm:px-6">
              <p className="t-small min-w-0 truncate"><span className="font-semibold text-white">{name}</span> <span className="tabular text-on-dark-muted">{open + 1} / {images.length}</span></p>
              <button type="button" autoFocus onClick={() => setOpen(null)} className="t-label min-h-11 border border-white/30 px-4 text-white transition-colors hover:bg-white hover:text-dark">Close</button>
            </div>
            <div className="grid place-items-center bg-dark-deep p-4 sm:p-8">
              <Image key={cur.src} src={cur.src} alt={cur.alt} width={cur.w} height={cur.h} sizes="90vw" className="h-auto max-h-[68vh] w-auto" style={{ maxWidth: `min(100%, ${cur.w}px)` }} />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
              <div className="flex flex-wrap items-center gap-3">
                <StageBadge stage={cur.stage} />
                <p className="t-small text-on-dark-muted">{cur.label}</p>
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => step(-1)} className="t-label min-h-11 border border-white/30 px-4 text-white transition-colors hover:bg-white hover:text-dark" aria-label="Previous photograph">Previous</button>
                <button type="button" onClick={() => step(1)} className="t-label min-h-11 border border-white/30 px-4 text-white transition-colors hover:bg-white hover:text-dark" aria-label="Next photograph">Next</button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </article>
  );
}
