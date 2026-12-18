"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { gsap, useGSAP, lenisRef } from "@/lib/gsap";
import { DUR, EASE } from "@/lib/motion";
import { FiArrowUpRight, FiChevronDown, FiX } from "react-icons/fi";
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
  const drawerTl = useRef(null);
  const subRef = useRef(null);
  const [svc, setSvc] = useState(false); // mobile services submenu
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
    // Drawer: one paused timeline (slide, rows, then CTA) that plays on open and reverses on
    // close. Without it (reduced motion) the drawer just toggles via its class names.
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({ paused: true, defaults: { ease: EASE.out } });
      tl.fromTo(".m-overlay", { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power1.out" }, 0)
        .fromTo(menuRef.current, { x: 0, xPercent: 100 }, { x: 0, xPercent: 0, duration: 0.5, ease: "power3.out" }, 0)
        .fromTo(".m-row", { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, stagger: 0.045 }, 0.2)
        .fromTo(".m-cta", { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, ">-0.2");
      drawerTl.current = tl;
      return () => { drawerTl.current = null; };
    });
    return () => mm.revert();
  }, { scope: root });

  // Services submenu: height 0 <-> auto (instant under reduced motion).
  useGSAP(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.to(subRef.current, { height: svc ? "auto" : 0, duration: reduce ? 0 : 0.35, ease: "power2.out", overwrite: true });
  }, { dependencies: [svc], scope: root });

  useEffect(() => {
    const tl = drawerTl.current;
    if (!tl) return;
    if (menu) tl.timeScale(1).play(); else tl.timeScale(1.6).reverse();
  }, [menu]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = useCallback((returnFocus = true) => {
    setMenu(false); setSvc(false);
    if (returnFocus) toggleRef.current?.focus();
  }, []);

  // Drawer: lock scroll, move focus in, trap Tab, close on Escape.
  useEffect(() => {
    const lenis = lenisRef.current;
    document.body.style.overflow = menu ? "hidden" : "";
    menu ? lenis?.stop() : lenis?.start();
    if (menu) menuRef.current?.querySelector(".m-row a")?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") { setOpen(false); if (menu) closeMenu(); return; }
      if (e.key !== "Tab" || !menu) return;
      const items = [...menuRef.current.querySelectorAll("a, button")].filter((el) => !el.closest("[inert]"));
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
    setMenu(false); setOpen(false); setSvc(false);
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
    <header ref={root} className={`fixed inset-x-0 top-0 z-[100] text-white transition-[background-color,box-shadow] duration-500 ${scrolled ? "bg-dark shadow-[0_1px_0_rgba(255,255,255,0.08)]" : "bg-transparent"}`}>
      <div className="container-custom flex h-20 items-center justify-between gap-3 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <Link href="/" onClick={(e) => go(e, "/")} className={`nav-logo flex min-w-0 items-center gap-2.5 justify-self-start transition-[visibility] duration-0 sm:gap-3 lg:gap-4 ${menu ? "invisible delay-300 lg:visible" : "delay-0"}`} aria-label="BVP Infra Projects, home">
          <Logo className="h-11 sm:h-14 lg:h-16" priority />
          <span className="flex flex-col text-left leading-[1.15]">
            <span className="font-display text-[1.5rem] font-semibold tracking-[-0.01em] text-white sm:text-[1.125rem] lg:text-[1.25rem]">BVP Infra</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex xl:gap-9">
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

        <div className="flex shrink-0 items-center gap-4 lg:justify-self-end">
          <Link href="/contact" onClick={(e) => go(e, "/contact")} className="nav-item btn btn-solid t-btn hidden min-h-11 sm:inline-flex">Get a Quote</Link>
          <button ref={toggleRef} type="button" className="relative grid h-12 w-12 place-items-center lg:hidden" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} aria-controls="mobile-menu" tabIndex={menu ? -1 : 0} onClick={() => (menu ? closeMenu() : setMenu(true))}>
            <span className={`absolute h-px w-6 bg-white transition-transform duration-300 ${menu ? "rotate-45" : "-translate-y-1.5"}`} />
            <span className={`absolute h-px w-6 bg-white transition-opacity duration-300 ${menu ? "opacity-0" : ""}`} />
            <span className={`absolute h-px w-6 bg-white transition-transform duration-300 ${menu ? "-rotate-45" : "translate-y-1.5"}`} />
          </button>
        </div>
      </div>

      <div aria-hidden="true" onClick={() => closeMenu()} className={`m-overlay fixed inset-0 z-10 bg-dark-deep/75 backdrop-blur-[2px] lg:hidden ${menu ? "opacity-100" : "pointer-events-none opacity-0"}`} />
      <div ref={menuRef} id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu" inert={!menu} className={`fixed right-0 top-0 z-20 flex h-dvh w-[82vw] min-w-[17.5rem] max-w-[22.5rem] flex-col border-l border-white/10 bg-dark lg:hidden ${menu ? "[transform:translateX(0)]" : "[transform:translateX(100%)]"}`}>
        <div className="flex h-20 shrink-0 items-center justify-between gap-2 border-b border-white/10 pl-5 pr-3">
          <Link href="/" onClick={(e) => go(e, "/")} className="flex min-w-0 items-center gap-2.5" aria-label="BVP Infra Projects, home">
            <Logo className="h-10 sm:h-10" />
            <span className="font-display text-[1.125rem] font-semibold leading-none tracking-[-0.01em] text-white">BVP Infra</span>
          </Link>
          <button type="button" aria-label="Close menu" onClick={() => closeMenu()} className="grid h-11 w-11 shrink-0 place-items-center text-white/85 transition-colors hover:text-accent-light">
            <FiX size={24} aria-hidden="true" />
          </button>
        </div>
        <div data-lenis-prevent className="flex-1 overflow-y-auto overscroll-contain px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          <ul>
            {links.map((l) => {
              const active = isActive(l.href);
              const rowCls = `group flex min-h-[3.75rem] flex-1 items-center justify-between gap-3 font-display text-[clamp(1.3125rem,1.2rem+0.4vw,1.4375rem)] font-medium leading-[1.2] tracking-[-0.02em] transition-colors hover:text-accent-light sm:min-h-[4rem] ${active ? "text-accent-light" : "text-white"}`;
              return (
                <li key={l.href} className="m-row border-b border-white/10">
                  <div className="flex items-center">
                    <Link href={l.href} onClick={(e) => go(e, l.href)} aria-current={active ? "page" : undefined} className={rowCls}>
                      {l.label}
                      {!l.dropdown && <FiArrowUpRight size={18} aria-hidden="true" className={`shrink-0 transition-[transform,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-light ${active ? "text-accent-light" : "text-on-dark-muted"}`} />}
                    </Link>
                    {l.dropdown && (
                      <button type="button" aria-label={svc ? "Hide services" : "Show services"} aria-expanded={svc} aria-controls="m-services" onClick={() => setSvc((v) => !v)} className="-mr-2 grid h-11 w-11 shrink-0 place-items-center text-on-dark-muted transition-colors hover:text-accent-light">
                        <FiChevronDown size={19} aria-hidden="true" className={`transition-transform duration-300 motion-reduce:transition-none ${svc ? "rotate-180 text-accent-light" : ""}`} />
                      </button>
                    )}
                  </div>
                  {l.dropdown && (
                    <ul id="m-services" ref={subRef} inert={!svc} className="h-0 overflow-hidden">
                      {l.dropdown.map((d) => (
                        <li key={d.href}>
                          <Link href={d.href} onClick={(e) => go(e, d.href)} className="flex min-h-11 items-center border-l border-white/10 py-2 pl-4 font-sans text-[0.875rem] leading-snug text-on-dark-muted transition-colors hover:border-accent-light hover:text-accent-light">
                            {d.label}
                          </Link>
                        </li>
                      ))}
                      <li aria-hidden="true" className="h-2" />
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="m-cta pt-6">
            <Link href="/contact" onClick={(e) => go(e, "/contact")} className="btn btn-solid w-full justify-center gap-2 !min-h-[3.125rem] !py-0 text-[0.9375rem] font-semibold">
              <span>Get a Quote</span>
              <svg width="15" height="10" viewBox="0 0 18 12" fill="none" aria-hidden="true"><path d="M0 6h16M11 1l5 5-5 5" stroke="currentColor" strokeWidth="1.5" /></svg>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
