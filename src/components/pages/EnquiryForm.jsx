"use client";
import { useRef, useState } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { gsap, useGSAP } from "@/lib/gsap";
import { DUR, EASE } from "@/lib/motion";
import { CONTACT, whatsappLink } from "@/data/contact";
import { services } from "@/data/services";

// One labelled control with its error message. `children` receives the shared a11y props.
function Field({ name, label, optional, error, className = "", children }) {
  return (
    <div className={`reveal ${className}`}>
      <label htmlFor={`f-${name}`} className="t-label font-semibold text-foreground">
        {label}
        {optional && <span className="font-normal text-muted"> (optional)</span>}
      </label>
      {children({ id: `f-${name}`, name, className: "field", "aria-invalid": !!error, "aria-describedby": error ? `${name}-err` : undefined })}
      {error && <p id={`${name}-err`} className="t-small mt-2 text-red-800">{error}</p>}
    </div>
  );
}

const Group = ({ title, children }) => (
  <fieldset className="@container mt-10 min-w-0">
    <legend className="reveal t-subheading mb-6 w-full border-b border-border pb-3 text-[1.125rem] text-primary-dark">{title}</legend>
    <div className="grid gap-x-6 gap-y-6 @lg:grid-cols-2">{children}</div>
  </fieldset>
);

// Empty optional fields are left out of the message.
const enquiryText = (f) => [
  "Hello BVP Infra Team,",
  "",
  "I would like to enquire about your services.",
  "",
  `Name: ${f.name}`,
  f.company ? `Company: ${f.company}` : null,
  `Phone: ${f.phone}`,
  f.email ? `Email: ${f.email}` : null,
  `Service: ${f.type}`,
  f.location ? `Project Location: ${f.location}` : null,
  f.budget ? `Project Budget: ${f.budget}` : null,
  "",
  "Project Details:",
  f.message,
  "",
  "Looking forward to hearing from your team.",
  "",
  "Thank you.",
].filter((line) => typeof line === "string").join("\n");

// Opens WhatsApp with the enquiry pre-filled (no server involved).
export default function EnquiryForm() {
  const root = useRef(null);
  const summary = useRef(null);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(""); // the WhatsApp link once opened

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(".reveal", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: DUR.base, ease: EASE.out, stagger: 0.06, scrollTrigger: { trigger: root.current, start: "top 85%", once: true } });
    });
    return () => mm.revert();
  }, { scope: root });

  const onSubmit = (e) => {
    e.preventDefault();
    const f = Object.fromEntries([...new FormData(e.currentTarget)].map(([k, v]) => [k, v.trim()]));
    const digits = f.phone.replace(/\D/g, "").length;
    const next = {};
    if (!f.name) next.name = "Enter your name.";
    if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) next.email = "Enter an email like name@company.com, or leave it empty.";
    if (!f.phone) next.phone = "Enter your phone number.";
    else if (!/^\+?[\d\s().-]+$/.test(f.phone) || digits < 10 || digits > 15) next.phone = "Enter a phone number with 10 to 15 digits.";
    if (!f.type) next.type = "Choose a service.";
    if (!f.message) next.message = "Tell us a little about the project.";
    setErrors(next);
    setSent("");
    if (Object.keys(next).length) { requestAnimationFrame(() => summary.current?.focus()); return; }

    const url = whatsappLink(enquiryText(f));
    window.open(url, "_blank", "noopener,noreferrer");
    // With noopener, window.open cannot report a blocked popup, so keep a plain link available.
    setSent(url);
  };

  const keys = Object.keys(errors);

  return (
    <form ref={root} onSubmit={onSubmit} noValidate aria-labelledby="form-h">
      <h2 id="form-h" className="reveal t-heading !max-w-none text-[clamp(1.875rem,3.6vw,3.25rem)]">Tell us about your project.</h2>
      <p className="reveal t-body mt-4 text-muted">Share a few details and our team will get back to you.</p>

      {keys.length > 0 && (
        <div ref={summary} tabIndex={-1} role="alert" className="mt-8 border-l-4 border-red-700 bg-red-50 p-4 text-red-900 focus:outline-none">
          <p className="t-small font-semibold">Fix {keys.length === 1 ? "this field" : "these fields"} to continue:</p>
          <ul className="t-small mt-1 list-disc pl-5">
            {keys.map((k) => <li key={k}><a href={`#f-${k}`} className="underline">{errors[k]}</a></li>)}
          </ul>
        </div>
      )}

      <Group title="Your details">
        <Field name="name" label="Full name" error={errors.name}>
          {(p) => <input {...p} autoComplete="name" required placeholder="Your full name" />}
        </Field>
        <Field name="company" label="Company name" optional>
          {(p) => <input {...p} autoComplete="organization" placeholder="Where you work" />}
        </Field>
        <Field name="email" label="Email address" optional error={errors.email}>
          {(p) => <input {...p} type="email" autoComplete="email" inputMode="email" placeholder="name@company.com" />}
        </Field>
        <Field name="phone" label="Phone number" error={errors.phone}>
          {(p) => <input {...p} type="tel" autoComplete="tel" inputMode="tel" required placeholder="+91 98765 43210" />}
        </Field>
      </Group>

      <Group title="Your project">
        <Field name="type" label="Service interested in" error={errors.type}>
          {(p) => (
            <span className="relative block">
              <select {...p} defaultValue="" required className="field appearance-none pr-12">
                <option value="" disabled>Choose a service</option>
                {services.map((s) => <option key={s.id} value={s.name}>{s.name}</option>)}
                <option value="Something else">Something else</option>
              </select>
              <svg width="12" height="8" viewBox="0 0 12 8" fill="none" aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 mt-1 -translate-y-1/2 text-primary">
                <path d="M1 1.5l5 5 5-5" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </span>
          )}
        </Field>
        <Field name="location" label="Project location" optional>
          {(p) => <input {...p} autoComplete="off" placeholder="City or site" />}
        </Field>
        <Field name="budget" label="Project budget" optional className="@lg:col-span-2">
          {(p) => <input {...p} autoComplete="off" placeholder="An approximate range, if you know it" />}
        </Field>
        <Field name="message" label="Project details" error={errors.message} className="@lg:col-span-2">
          {(p) => <textarea {...p} rows={7} required maxLength={2000} className="field min-h-44 resize-y leading-relaxed" placeholder="Tell us about your space, requirements, location and project timeline…" />}
        </Field>
      </Group>

      <div className="reveal mt-8 border-t border-border pt-8">
        <button type="submit" className="btn btn-solid t-btn w-full justify-center !min-h-14 sm:w-auto">
          <FaWhatsapp size={20} aria-hidden="true" />
          <span>Send Enquiry on WhatsApp</span>
        </button>
        <p className="t-small mt-4 max-w-md text-muted">This opens WhatsApp with the enquiry filled in. Nothing is sent until you press send there.</p>
      </div>

      <p role="status" className={`t-small ${sent ? "mt-6 border-l-4 border-accent bg-secondary p-4 text-foreground" : "sr-only"}`}>
        {sent && (
          <>
            Your enquiry is not sent yet. Press send in WhatsApp to finish.{" "}
            If WhatsApp did not open, <a className="underline" href={sent} target="_blank" rel="noopener noreferrer">open it here</a>.{" "}
            You can also write to <a className="underline" href={CONTACT.emailHref}>{CONTACT.email}</a> or call <a className="underline tabular" href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>.
          </>
        )}
      </p>
    </form>
  );
}
