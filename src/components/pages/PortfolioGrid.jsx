"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import RevealGrid from "@/components/animations/RevealGrid";
import StageBadge from "@/components/ui/StageBadge";

// Category filter + cover grid. Chips are real buttons with aria-pressed; the grid
// announces how many projects match.
export default function PortfolioGrid({ items, categories }) {
  const [cat, setCat] = useState("All");
  const shown = cat === "All" ? items : items.filter((p) => p.category === cat);
  const options = ["All", ...categories];

  return (
    <div>
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            aria-pressed={cat === o}
            onClick={() => setCat(o)}
            className={`t-label min-h-11 border px-4 transition-colors ${cat === o ? "border-primary bg-primary text-white" : "border-border bg-background text-foreground hover:border-primary hover:text-primary"}`}
          >
            {o}
            <span className="tabular ml-2 opacity-70">{o === "All" ? items.length : items.filter((p) => p.category === o).length}</span>
          </button>
        ))}
      </div>
      <p className="t-small mt-6 text-muted" role="status">{shown.length} {shown.length === 1 ? "project" : "projects"}{cat === "All" ? "" : ` in ${cat.toLowerCase()}`}</p>

      <RevealGrid deps={cat} className="mt-6 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <article key={p.slug} className="reveal group relative">
            <Link href={`#${p.slug}`} className="block focus-visible:outline-offset-8" aria-label={`${p.name}: view ${p.count} photographs`}>
              <div className="relative aspect-[4/3] overflow-hidden bg-dark-secondary">
                <Image src={p.cover.src} alt="" fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105" />
                <StageBadge stage={p.cover.stage} className="absolute bottom-3 left-3" />
              </div>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <h3 className="t-subheading text-[1.25rem] text-foreground lg:text-[1.375rem]">{p.name}</h3>
                  <p className="t-small mt-1 text-muted">{p.scope}</p>
                </div>
                <span className="t-label shrink-0 border border-border px-3 py-1 text-foreground">{p.client}</span>
              </div>
              <p className="t-label tabular mt-3 text-muted">{p.count} {p.count === 1 ? "photograph" : "photographs"}</p>
            </Link>
          </article>
        ))}
      </RevealGrid>
    </div>
  );
}
