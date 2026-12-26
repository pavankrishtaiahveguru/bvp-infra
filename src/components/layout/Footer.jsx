import Link from "next/link";
import Logo from "@/components/ui/Logo";
import RevealGrid from "@/components/animations/RevealGrid";
import BackToTop from "./BackToTop";
import { services } from "@/data/services";
import { navLinks } from "@/data/site";
import { CONTACT } from "@/data/contact";
import DevelopedByStaffArc from "../common/DevelopedByStaffArc";

const linkCls =
  "t-small inline-flex min-h-11 items-center text-on-dark-muted transition-colors hover:text-accent-light lg:min-h-8";

// Four columns on desktop (brand, navigate, services, contact), two on tablet, one on
// mobile. Columns share one heading style and one top edge so nothing floats.
export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-dark-deep text-on-dark">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-primary-light via-accent to-accent-light/0"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 top-0 h-full w-1/4 skew-x-[-14deg] bg-primary-dark/30"
        aria-hidden="true"
      />

      <RevealGrid className="container-custom relative grid gap-x-10 gap-y-12 pb-12 pt-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-8 lg:pb-16 lg:pt-20">
        <div className="reveal sm:col-span-2 lg:col-span-4 lg:pr-8">
          <Link
            href="/"
            className="inline-flex items-center gap-4"
            aria-label="BVP Infra Projects, home"
          >
            <Logo className="h-14" />
            <span className="t-subheading text-white">
              BVP Infra
              <br />
              Projects
            </span>
          </Link>
          <p className="t-small mt-7 max-w-sm text-on-dark-muted">
            Commercial construction, workplace interiors and infrastructure
            solutions, delivered from first concept to final handover.
          </p>
          <div className="mt-7 flex items-start gap-4">
            <span className="mt-2 flex shrink-0 gap-1" aria-hidden="true">
              <i className="h-1 w-6 bg-primary-light" />
              <i className="h-1 w-4 bg-accent" />
              <i className="h-1 w-2 bg-accent-light" />
            </span>
            <p className="t-small font-display text-on-dark">
              We envision. We design. We build. We transform.
            </p>
          </div>
        </div>

        <FooterCol
          title="Navigate"
          className="sm:order-2 lg:order-none lg:col-span-2"
        >
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={linkCls}>
                {l.label}
              </Link>
            </li>
          ))}
        </FooterCol>

        <FooterCol
          title="Services"
          className="sm:order-4 sm:col-span-2 lg:order-none lg:col-span-3"
          listClass="sm:columns-2 sm:gap-10 lg:columns-1"
        >
          {services.map((s) => (
            <li key={s.id} className="break-inside-avoid">
              <Link href={`/services#service-${s.id}`} className={linkCls}>
                {s.name}
              </Link>
            </li>
          ))}
        </FooterCol>

        <div className="reveal sm:order-3 lg:order-none lg:col-span-3">
          <Heading>Contact</Heading>
          <dl className="mt-4 grid gap-5">
            <div>
              <dt className="t-label text-on-dark-muted">Contact person</dt>
              <dd className="t-small mt-1 text-on-dark">{CONTACT.person}</dd>
            </div>
            <div>
              <dt className="t-label text-on-dark-muted">Phone</dt>
              <dd>
                <a
                  href={CONTACT.phoneHref}
                  className="t-small tabular inline-flex min-h-11 items-center text-on-dark transition-colors hover:text-accent-light lg:min-h-8"
                >
                  {CONTACT.phoneDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt className="t-label text-on-dark-muted">Email</dt>
              <dd>
                <a
                  href={CONTACT.emailHref}
                  className="t-small inline-flex min-h-11 items-center break-all text-on-dark transition-colors hover:text-accent-light lg:min-h-8"
                >
                  {CONTACT.email}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </RevealGrid>

      <div className="relative border-t border-white/10">
        <div className="container-custom flex flex-col gap-1 pb-24 pt-4 sm:flex-row sm:items-center sm:justify-between sm:pb-4 sm:pr-28">
          <p className="t-label text-on-dark-muted">
            © {new Date().getFullYear()} BVP Infra Projects. All rights
            reserved.
          </p>
          <DevelopedByStaffArc />
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}

function Heading({ children }) {
  return (
    <div>
      <span className="block h-0.5 w-8 bg-accent-light" aria-hidden="true" />
      <h2 className="t-subheading mt-4 text-[1.125rem] text-white">
        {children}
      </h2>
    </div>
  );
}

function FooterCol({ title, className = "", listClass = "", children }) {
  return (
    <nav aria-label={title} className={`reveal ${className}`}>
      <Heading>{title}</Heading>
      <ul className={`mt-3 ${listClass}`}>{children}</ul>
    </nav>
  );
}
