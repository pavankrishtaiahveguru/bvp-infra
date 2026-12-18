"use client";
import { useState } from "react";
import TextReveal from "@/components/animations/TextReveal";
import ScrollReveal from "@/components/animations/ScrollReveal";
import LogoMarquee from "@/components/ui/LogoMarquee";
import Button from "@/components/ui/Button";
import { clients } from "@/data/clients";

const row1 = clients.slice(0, 6);
const row2 = clients.slice(6);

export default function Clients({ lines = ["Trusted Partnerships.", "Lasting Impact."], intro = "Organisations BVP Infra has worked with.", preview = false, bg = "bg-secondary" }) {
  const [paused, setPaused] = useState(false);
  return (
    <section id="clients" className={`section overflow-hidden ${bg}`}>
      <div className="container-custom grid gap-8 lg:grid-cols-12">
        <TextReveal as="h2" className="t-heading lg:col-span-7" lines={lines} />
        <ScrollReveal as="p" className="t-body text-muted lg:col-span-4 lg:col-start-9 lg:self-end">
          {intro}
        </ScrollReveal>
      </div>
      <div className="mt-16 grid gap-4 sm:gap-6 lg:mt-20">
        <LogoMarquee items={row1} label="Clients, first row" duration={50} paused={paused} />
        <LogoMarquee items={row2} reverse label="Clients, second row" duration={55} paused={paused} />
      </div>
      <div className="container-custom mt-8 flex flex-wrap items-center justify-between gap-4">
        {preview ? <Button href="/clients" variant="dark">View All Clients</Button> : <span />}
        <div className="motion-reduce:hidden">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="t-label inline-flex min-h-11 items-center gap-3 border border-border bg-background px-4 text-foreground transition-colors hover:border-primary hover:text-primary"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
            {paused ? <path d="M2 1l9 5-9 5z" /> : <path d="M2 1h3v10H2zM7 1h3v10H7z" />}
          </svg>
          {paused ? "Play logo scrolling" : "Pause logo scrolling"}
        </button>
        </div>
      </div>
    </section>
  );
}
