import Image from "next/image";

export default function ProjectCard({ project, index, className = "", imageClass = "" }) {
  return (
    <article className={`project-card group relative shrink-0 ${className}`}>
      <div className={`relative overflow-hidden bg-dark-secondary ${imageClass}`}>
        <Image
          src={project.src}
          alt={project.alt}
          fill
          sizes="(min-width:1024px) min(38vw, 680px), (min-width:640px) 56vw, 78vw"
          className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/10 to-transparent" />
        <span className="t-stat absolute left-5 top-4 text-[2rem] text-white/70 md:text-[2.5rem]">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <h3 className="t-subheading text-balance text-[1.25rem] text-white lg:text-[1.375rem]">{project.name}</h3>
          <p className="t-small mt-1 text-on-dark-muted">{project.scope}</p>
        </div>
        <span className="t-label mt-1 shrink-0 border border-white/25 px-3 py-1 text-on-dark">{project.client}</span>
      </div>
    </article>
  );
}
