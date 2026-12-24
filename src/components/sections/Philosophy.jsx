import TextReveal from "@/components/animations/TextReveal";
import ScrollReveal from "@/components/animations/ScrollReveal";
import Button from "@/components/ui/Button";
import ImageReveal from "@/components/animations/ImageReveal";
import { bvp } from "@/data/bvp-photos";

export default function Philosophy() {
  return (
    <section id="about" className="section overflow-hidden bg-background pt-28 lg:pt-40">
      {/* Navy melts into the page: eased stops so the hero edge never reads as a line */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-dark via-dark/60 via-35% to-transparent lg:h-40" />
      <div className="container-custom grid gap-16 lg:grid-cols-12 lg:items-center lg:gap-8">
        <div className="lg:col-span-5 lg:pr-4">
          <TextReveal as="h2" className="t-display lg:max-xl:!text-[3.25rem]" lines={["Every Great", "Space Begins", "With a Vision."]} />
          <div className="mt-10 grid gap-6 lg:mt-16 lg:max-w-xl">
            <ScrollReveal as="p" className="t-body text-muted">
              BVP Infra Projects turns ideas into working environments. Each project starts with listening: what the space has to do, who it is for and how it should feel once the work is done.
            </ScrollReveal>
            <ScrollReveal as="p" delay={0.1} className="t-body text-muted">
              From there we plan, coordinate and build, carrying one vision from civil work and interiors through services and finishes, so the space that opens matches the space that was imagined.
            </ScrollReveal>
            <ScrollReveal delay={0.2} className="mt-4 flex items-center gap-4">
              <span className="flex gap-1.5" aria-hidden="true"><i className="h-1.5 w-10 bg-primary" /><i className="h-1.5 w-6 bg-accent" /><i className="h-1.5 w-3 bg-accent-light" /></span>
              <span className="t-label text-foreground">We envision. We design. We build. We transform.</span>
            </ScrollReveal>
            <ScrollReveal delay={0.3} className="mt-2"><Button href="/about" variant="dark">About BVP Infra</Button></ScrollReveal>
          </div>
        </div>

        {/* Editorial composition: wide lead photograph with an offset, overlapping detail */}
        <div className="lg:col-span-7">
          <ImageReveal src={bvp.boardroom.src} alt={bvp.boardroom.alt} className="aspect-[4/3] w-full sm:aspect-[3/2]" sizes="(min-width:1600px) 900px, (min-width:1024px) 58vw, 100vw" parallax={4} />
          <figure className="grid grid-cols-12 items-start">
            <div className="relative z-10 col-span-9 -mt-[10%] sm:col-span-7 lg:-ml-8">
              <ImageReveal src={bvp.lounge.src} alt={bvp.lounge.alt} className="aspect-[4/3] border-background border-r-[6px] border-t-[6px] lg:border-l-[8px] lg:border-r-[8px] lg:border-t-[8px]" sizes="(min-width:1600px) 560px, (min-width:1024px) 36vw, 75vw" start="top 92%" delay={0.12} />
            </div>
            <ScrollReveal as="figcaption" delay={0.2} className="col-span-12 mt-5 sm:col-span-4 sm:col-start-9">
              <span aria-hidden="true" className="mb-3 block h-1 w-10 bg-accent" />
              <span className="t-label block text-muted">BVP project photographs: conference room and lounge interiors</span>
            </ScrollReveal>
          </figure>
        </div>
      </div>
    </section>
  );
}
