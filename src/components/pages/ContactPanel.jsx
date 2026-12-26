"use client";
import { useEffect, useRef, useState } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { gsap, useGSAP } from "@/lib/gsap";
import { DUR, EASE } from "@/lib/motion";
import { CONTACT, whatsappLink } from "@/data/contact";

const linkCls = "t-subheading inline-flex min-h-11 items-center text-white underline decoration-white/25 underline-offset-8 transition-colors hover:text-accent-light hover:decoration-accent-light";

export default function ContactPanel() {
  const root = useRef(null);
  const timer = useRef(null);
  const [copy, setCopy] = useState(""); // "", "done" or "failed"

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({ defaults: { duration: DUR.base, ease: EASE.out }, scrollTrigger: { trigger: root.current, start: "top 85%", once: true } })
        .fromTo(root.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1 })
        .fromTo(".panel-rule", { scaleX: 0 }, { scaleX: 1, ease: EASE.mask }, 0.25)
        .fromTo(".panel-row", { y: 16, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1 }, 0.25);
    });
    return () => mm.revert();
  }, { scope: root });

  useEffect(() => () => clearTimeout(timer.current), []);

  const copyEmail = async () => {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopy("done");
    } catch {
      setCopy("failed");
    }
    timer.current = setTimeout(() => setCopy(""), 4000);
  };

  return (
    <div ref={root} className="reveal on-dark relative isolate overflow-hidden px-6 py-10 sm:px-8 md:px-6 lg:px-10 lg:py-12">
      <div className="pointer-events-none absolute -right-16 top-0 -z-10 h-full w-2/5 skew-x-[-14deg] bg-primary-dark/70" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-3 -z-10 border border-white/10" aria-hidden="true" />

      <h2 id="details-h" className="t-subheading text-white">Speak with us directly</h2>
      <span className="panel-rule mt-5 block h-px w-14 origin-left bg-accent-light" aria-hidden="true" />

      <dl className="mt-8 divide-y divide-white/10">
        <div className="panel-row pb-6">
          <dt className="t-label text-on-dark-muted">Contact person</dt>
          <dd className="t-subheading mt-2 text-white">{CONTACT.person}</dd>
        </div>
        <div className="panel-row py-6">
          <dt className="t-label text-on-dark-muted">Phone</dt>
          <dd className="mt-1"><a href={CONTACT.phoneHref} className={`${linkCls} tabular whitespace-nowrap !text-[1.25rem] xl:!text-[1.5rem]`}>{CONTACT.phoneDisplay}</a></dd>
        </div>
        <div className="panel-row pt-6">
          <dt className="t-label text-on-dark-muted">Email</dt>
          <dd className="mt-1">
            <a href={CONTACT.emailHref} className={`${linkCls} break-all !text-[1.125rem] xl:!text-[1.3125rem]`}>{CONTACT.email}</a>
            <button type="button" onClick={copyEmail} className="t-label mt-3 flex min-h-11 items-center border border-white/25 px-4 text-white transition-colors hover:border-accent-light hover:text-accent-light">
              {copy === "done" ? "Email copied" : "Copy email"}
            </button>
            <p role="status" className={`t-small mt-2 text-on-dark-muted ${copy === "failed" ? "" : "sr-only"}`}>
              {copy === "done" && "Email address copied."}
              {copy === "failed" && "Couldn't copy. Select the address above instead."}
            </p>
          </dd>
        </div>
      </dl>

      <div className="panel-row mt-6 border-t border-white/10 pt-6">
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-outline t-btn w-full justify-center text-center !min-h-14 !gap-2.5 !whitespace-normal !px-4 !py-3">
          <FaWhatsapp size={20} className="shrink-0" aria-hidden="true" />
          <span>Chat with us on WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
