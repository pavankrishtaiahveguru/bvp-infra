"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { gsap, useGSAP, lenisRef } from "@/lib/gsap";
import { DUR, EASE } from "@/lib/motion";
import Logo from "@/components/ui/Logo";
import { navLinks as links } from "@/data/site";

const Chevron = ({ open }) => (
  <svg width="9" height="6" viewBox="0 0 9 6" fill="none" aria-hidden="true" className={`transition-transform ${open ? "rotate-180" : ""}`}>
    <path d="M1 1l3.5 3.5L8 1" stroke="currentColor" strokeWidth="1.4" />
  </svg>
);

export default function Navbar() {
  const root = useRef(null);
  const toggleRef = useRef(null);
  const menuRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false); // desktop services dropdown
  const [menu, setMenu] = useState(false); // mobile drawer
  const pathname = usePathname();
  const isActive = (href) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"));

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(".nav-logo", { yPercent: -120, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.1, ease: EASE.soft, delay: 0.2 });
      gsap.fromTo(".nav-item", { y: -20, opacity: 0 }, { y: 0, opacity: 1, duration: DUR.base, ease: EASE.out, stagger: 0.06, delay: 0.5 });
    });
    return () => mm.revert();
  }, { scope: root });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = useCallback((returnFocus = true) => {
    setMenu(false);
    if (returnFocus) toggleRef.current?.focus();
  }, []);

  // Drawer: lock scroll, move focus in, trap Tab, close on Escape.
  useEffect(() => {
    const lenis = lenisRef.current;
    document.body.style.overflow = menu ? "hidden" : "";
    menu ? lenis?.stop() : lenis?.start();
    if (menu) menuRef.current?.querySelector("a")?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") { setOpen(false); if (menu) closeMenu(); return; }
      if (e.key !== "Tab" || !menu) return;
      const items = [toggleRef.current, ...menuRef.current.querySelectorAll("a")].filter(Boolean);
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; lenisRef.current?.start(); };
  }, [menu, closeMenu]);

  // Close any open menu on navigation. Hash links to a section of the page we are
  // already on scroll smoothly with Lenis; everything else is a normal Link navigation.
  const go = (e, href) => {
    const wasMenu = menu;
    setMenu(false); setOpen(false);
    const [path, hash] = href.split("#");
    if (hash && path === pathname) {
      e.preventDefault();
      const target = document.getElementById(hash);
      history.pushState(null, "", href);
      setTimeout(() => {
        if (!target) return;
        if (lenisRef.current) lenisRef.current.scrollTo(target, { duration: 1.4 });
        else target.scrollIntoView();
      }, wasMenu ? 250 : 0);
    } else if (!hash && path === pathname) {
      e.preventDefault();
      if (lenisRef.current) lenisRef.current.scrollTo(0, { duration: 1.4 }); else window.scrollTo({ top: 0 });
    }
  };

  return (
    <header ref={root} className={`fixed inset-x-0 top-0 z-[100] text-white transition-[background-color,box-shadow] duration-500 ${scrolled || menu ? "bg-dark shadow-[0_1px_0_rgba(255,255,255,0.08)]" : "bg-transparent"}`}>
      <div className="container-custom flex h-20 items-center justify-between">
        <Link href="/" onClick={(e) => go(e, "/")} className="nav-logo flex items-center gap-3" aria-label="BVP Infra Projects, home">
          <Logo className="h-14" priority />
          <span className="t-nav hidden leading-tight sm:block">BVP Infra<br /><span className="text-on-dark-muted">Projects</span></span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
          {links.map((l) => (
            <div
              key={l.href}
              className="nav-item relative flex items-center"
              onMouseEnter={() => l.dropdown && setOpen(true)}
              onMouseLeave={() => l.dropdown && setOpen(false)}
              onBlur={(e) => l.dropdown && !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
            >
              <Link href={l.href} onClick={(e) => go(e, l.href)} aria-current={isActive(l.href) ? "page" : undefined} className="t-nav group relative inline-flex items-center py-2 text-white/85 transition-colors hover:text-white">
                {l.label}
                <span className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-accent-light transition-transform duration-500 ${isActive(l.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
              </Link>
              {l.dropdown && (
                <>
                  <button type="button" aria-label="Show services" aria-expanded={open} aria-controls="services-menu" onClick={() => setOpen((o) => !o)} className="grid h-8 w-8 place-items-center text-white/85 hover:text-white">
                    <Chevron open={open} />
                  </button>
                  <div id="services-menu" className={`absolute left-1/2 top-full w-72 -translate-x-1/2 pt-4 transition-all duration-300 ${open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"}`}>
                    <ul className="border border-white/10 bg-dark p-2 shadow-2xl">
                      {l.dropdown.map((d) => (
                        <li key={d.href}><Link href={d.href} onClick={(e) => go(e, d.href)} className="t-small block px-4 py-3 text-on-dark-muted transition-colors hover:bg-white/5 hover:text-white">{d.label}</Link></li>
                      ))}
                    </ul>
                  </div>
                </>
              )}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link href="/contact" onClick={(e) => go(e, "/contact")} className="nav-item btn btn-solid t-btn hidden min-h-11 sm:inline-flex">Get a Quote</Link>
          <button ref={toggleRef} type="button" className="relative grid h-12 w-12 place-items-center lg:hidden" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} aria-controls="mobile-menu" onClick={() => (menu ? closeMenu() : setMenu(true))}>
            <span className={`absolute h-px w-6 bg-white transition-transform duration-300 ${menu ? "rotate-45" : "-translate-y-1.5"}`} />
            <span className={`absolute h-px w-6 bg-white transition-opacity duration-300 ${menu ? "opacity-0" : ""}`} />
            <span className={`absolute h-px w-6 bg-white transition-transform duration-300 ${menu ? "-rotate-45" : "translate-y-1.5"}`} />
          </button>
        </div>
      </div>

      <div ref={menuRef} id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu" inert={!menu} className={`fixed inset-x-0 bottom-0 top-20 overflow-y-auto bg-dark transition-[clip-path] duration-700 ease-[cubic-bezier(.7,0,.2,1)] lg:hidden ${menu ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(0_0_100%_0)]"}`}>
        <ul className="container-custom flex min-h-full flex-col justify-center gap-1 py-10">
          {links.map((l, i) => (
            <li key={l.href} className="border-b border-white/10">
              <Link href={l.href} onClick={(e) => go(e, l.href)} aria-current={isActive(l.href) ? "page" : undefined} className={`t-display flex items-baseline justify-between py-4 text-[2.25rem] ${isActive(l.href) ? "text-accent-light" : "text-white"}`}>
                {l.label}<span className="t-label text-on-dark-muted">0{i + 1}</span>
              </Link>
            </li>
          ))}
          <li className="pt-8"><Link href="/contact" onClick={(e) => go(e, "/contact")} className="btn btn-solid t-btn w-full justify-center">Get a Quote</Link></li>
        </ul>
      </div>
    </header>
  );
}
