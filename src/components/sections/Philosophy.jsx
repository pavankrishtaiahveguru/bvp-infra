import TextReveal from "@/components/animations/TextReveal";
import ScrollReveal from "@/components/animations/ScrollReveal";
import Button from "@/components/ui/Button";
import ImageReveal from "@/components/animations/ImageReveal";
import { photos } from "@/data/projects";

export default function Philosophy() {
  return (
    <section id="about" className="section overflow-hidden bg-background pt-28 lg:pt-40">
      {/* Navy melts into the page: eased stops so the hero edge never reads as a line */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-dark via-dark/60 via-35% to-transparent lg:h-40" />
      <div className="container-custom grid gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6 lg:pr-8">
          <TextReveal as="h2" className="t-display" lines={["Every Great", "Space Begins", "With a Vision."]} />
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

        {/* Overlapping image composition */}
        <div className="relative lg:col-span-6">
          <ImageReveal src={photos.avanceBoardroom} alt="Completed boardroom with a long timber table and a glazed wall onto a garden" className="ml-auto aspect-[4/5] w-[80%] lg:w-[72%]" sizes="(min-width:1024px) 40vw, 80vw" start="top 90%" fast />
          <ImageReveal src={photos.avanceGlass} alt="Glazed meeting room seen through landscaped planting" className="absolute -bottom-12 left-0 aspect-square w-[52%] border-[8px] border-background lg:-bottom-20 lg:w-[46%]" sizes="(min-width:1024px) 25vw, 45vw" start="top 95%" delay={0.12} fast />
          <span aria-hidden="true" className="absolute -right-3 top-10 hidden h-40 w-1.5 bg-gradient-to-b from-accent-light to-accent lg:block" />
          <p className="t-label mt-20 text-muted lg:ml-[52%] lg:mt-28">Phoenix aVance, completed interior</p>
        </div>
      </div>
    </section>
  );
}
