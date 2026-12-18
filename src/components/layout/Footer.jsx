import Link from "next/link";
import Logo from "@/components/ui/Logo";
import { services } from "@/data/services";
import { navLinks } from "@/data/site";
import { CONTACT } from "@/data/contact";

export default function Footer() {
  return (
    <footer className="bg-dark-deep text-on-dark">
      <div className="container-custom grid gap-12 pb-10 pt-16 sm:grid-cols-2 lg:grid-cols-12 lg:pt-20">
        <div className="sm:col-span-2 lg:col-span-4">
          <Link href="/" className="inline-flex items-center gap-3" aria-label="BVP Infra Projects, home">
            <Logo className="h-16" />
            <span className="t-subheading">BVP Infra<br />Projects</span>
          </Link>
          <p className="t-small mt-8 max-w-sm text-on-dark-muted">
            Commercial construction, workplace interiors and infrastructure solutions, delivered from first concept to final handover.
          </p>
          <p className="t-small mt-6 text-on-dark-muted">We envision. We design. We build. We transform.</p>
        </div>

        <FooterCol title="Navigate" className="lg:col-span-2 lg:col-start-6" items={navLinks.map((l) => ({ label: l.label, href: l.href }))} />
        <FooterCol title="Services" className="lg:col-span-3" items={services.map((s) => ({ label: s.name, href: `/services#service-${s.id}` }))} />

        <address className="not-italic lg:col-span-3 lg:col-start-10 lg:-ml-4 xl:col-start-10">
          <p className="t-label mb-5 font-display text-white">Contact</p>
          <p className="t-small text-on-dark-muted">{CONTACT.person}</p>
          <ul className="mt-2.5 space-y-2.5">
            <li>
              <a href={CONTACT.phoneHref} className="t-small tabular inline-flex min-h-11 items-center text-on-dark transition-colors hover:text-accent-light lg:min-h-0">{CONTACT.phoneDisplay}</a>
            </li>
            <li>
              <a href={CONTACT.emailHref} className="t-small inline-flex min-h-11 items-center break-all text-on-dark transition-colors hover:text-accent-light lg:min-h-0">{CONTACT.email}</a>
            </li>
          </ul>
        </address>
      </div>
      <div className="container-custom flex flex-col gap-3 border-t border-white/10 py-6 sm:flex-row sm:justify-between">
        <p className="t-label text-on-dark-muted">© {new Date().getFullYear()} BVP Infra Projects. All rights reserved.</p>
        <p className="t-label text-on-dark-muted">Clients include Phoenix Group, Infosys and Wipro.</p>
      </div>
    </footer>
  );
}

function FooterCol({ title, items, className }) {
  return (
    <nav aria-label={title} className={className}>
      <p className="t-label mb-5 font-display text-white">{title}</p>
      <ul className="space-y-2.5">
        {items.map((i) => (
          <li key={i.label}><Link href={i.href} className="t-small inline-block py-0.5 text-on-dark-muted transition-colors hover:text-accent-light">{i.label}</Link></li>
        ))}
      </ul>
    </nav>
  );
}
