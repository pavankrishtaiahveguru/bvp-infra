"use client";
import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { DUR, EASE } from "@/lib/motion";
import { CONTACT } from "@/data/contact";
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

// Opens the visitor's email app with the enquiry pre-filled (no server involved).
export default function EnquiryForm() {
  const root = useRef(null);
  const summary = useRef(null);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(".reveal", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: DUR.base, ease: EASE.out, stagger: 0.06, scrollTrigger: { trigger: root.current, start: "top 85%", once: true } });
    });
    return () => mm.revert();
  }, { scope: root });

  const onSubmit = (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    const next = {};
    if (!f.name?.trim()) next.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email?.trim() ?? "")) next.email = "Enter an email like name@company.com.";
    if (!f.type) next.type = "Choose a project type.";
    if (!f.location?.trim()) next.location = "Enter the city or site for the project.";
    if (!f.message?.trim()) next.message = "Tell us a little about the project.";
    setErrors(next);
    setSent(false);
    if (Object.keys(next).length) { requestAnimationFrame(() => summary.current?.focus()); return; }

    const lines = [
      `Name: ${f.name.trim()}`,
      ...(f.company?.trim() ? [`Company: ${f.company.trim()}`] : []),
      `Email: ${f.email.trim()}`,
      ...(f.phone?.trim() ? [`Phone: ${f.phone.trim()}`] : []),
      `Project type: ${f.type}`,
      `Project location: ${f.location.trim()}`,
      ...(f.budget?.trim() ? [`Project budget: ${f.budget.trim()}`] : []),
      "",
      f.message.trim(),
    ];
    const subject = `Project enquiry from ${f.name.trim()}`;
    const a = document.createElement("a");
    a.href = `${CONTACT.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    a.click();
    setSent(true);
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
        <Field name="email" label="Email address" error={errors.email}>
          {(p) => <input {...p} type="email" autoComplete="email" inputMode="email" required placeholder="name@company.com" />}
        </Field>
        <Field name="phone" label="Phone number" optional>
          {(p) => <input {...p} type="tel" autoComplete="tel" inputMode="tel" placeholder="Include your country code" />}
        </Field>
      </Group>

      <Group title="Your project">
        <Field name="type" label="Project type" error={errors.type}>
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
        <Field name="location" label="Project location" error={errors.location}>
          {(p) => <input {...p} autoComplete="off" required placeholder="City or site" />}
        </Field>
        <Field name="budget" label="Project budget" optional className="@lg:col-span-2">
          {(p) => <input {...p} autoComplete="off" placeholder="An approximate range, if you know it" />}
        </Field>
        <Field name="message" label="Project details" error={errors.message} className="@lg:col-span-2">
          {(p) => <textarea {...p} rows={7} required className="field min-h-44 resize-y leading-relaxed" placeholder="Tell us about your space, requirements, location and project timeline…" />}
        </Field>
      </Group>

      <div className="reveal mt-8 flex flex-col gap-4 border-t border-border pt-8 xl:flex-row xl:items-center xl:gap-8">
        <button type="submit" className="btn btn-solid t-btn w-full shrink-0 justify-center !min-h-14 sm:w-auto sm:self-start">
          <span>Send project enquiry</span>
          <svg width="18" height="12" viewBox="0 0 18 12" fill="none" aria-hidden="true"><path d="M0 6h16M11 1l5 5-5 5" stroke="currentColor" strokeWidth="1.5" /></svg>
        </button>
        <p className="t-small max-w-sm text-muted">This opens your email app with the enquiry filled in. Nothing is sent until you press send there.</p>
      </div>

      <p role="status" className={`t-small ${sent ? "mt-6 border-l-4 border-accent bg-secondary p-4 text-foreground" : "sr-only"}`}>
        {sent && <>Your enquiry is not sent yet. Press send in your email app to finish. If the app did not open, write to <a className="underline" href={CONTACT.emailHref}>{CONTACT.email}</a> or call <a className="underline tabular" href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>.</>}
      </p>
    </form>
  );
}
