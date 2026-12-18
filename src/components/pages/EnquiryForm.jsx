"use client";
import { useRef, useState } from "react";
import { CONTACT } from "@/data/contact";
import { services } from "@/data/services";

const fieldCls = "t-body mt-2 block max-w-none min-h-12 w-full border border-border bg-background px-4 py-3 text-foreground transition-colors hover:border-primary/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 aria-[invalid=true]:border-red-700";

// Opens the visitor's email app with the enquiry pre-filled (no server involved).
export default function EnquiryForm() {
  const summary = useRef(null);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    const next = {};
    if (!f.name?.trim()) next.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email?.trim() ?? "")) next.email = "Enter an email like name@company.com.";
    if (!f.message?.trim()) next.message = "Tell us a little about the project.";
    setErrors(next);
    setSent(false);
    if (Object.keys(next).length) { requestAnimationFrame(() => summary.current?.focus()); return; }

    const lines = [
      `Name: ${f.name.trim()}`,
      ...(f.company?.trim() ? [`Company: ${f.company.trim()}`] : []),
      `Email: ${f.email.trim()}`,
      ...(f.phone?.trim() ? [`Phone: ${f.phone.trim()}`] : []),
      ...(f.type ? [`Enquiry about: ${f.type}`] : []),
      "",
      f.message.trim(),
    ];
    const subject = `Project enquiry from ${f.name.trim()}`;
    const a = document.createElement("a");
    a.href = `${CONTACT.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    a.click();
    setSent(true);
  };

  const err = (k) => (errors[k] ? `${k}-err` : undefined);
  const keys = Object.keys(errors);

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-6" aria-labelledby="form-h">
      <h2 id="form-h" className="t-heading !max-w-none text-[clamp(1.875rem,4vw,3rem)]">Send an enquiry</h2>

      {keys.length > 0 && (
        <div ref={summary} tabIndex={-1} role="alert" className="border-l-4 border-red-700 bg-red-50 p-4 text-red-900 focus:outline-none">
          <p className="t-small font-semibold">Fix {keys.length === 1 ? "this field" : "these fields"} to continue:</p>
          <ul className="t-small mt-1 list-disc pl-5">
            {keys.map((k) => <li key={k}><a href={`#f-${k}`} className="underline">{errors[k]}</a></li>)}
          </ul>
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="f-name" className="t-label text-foreground">Name</label>
          <input id="f-name" name="name" autoComplete="name" required aria-required="true" aria-invalid={!!errors.name} aria-describedby={err("name")} className={fieldCls} />
          {errors.name && <p id="name-err" className="t-small mt-1 text-red-800">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="f-company" className="t-label text-foreground">Company (optional)</label>
          <input id="f-company" name="company" autoComplete="organization" className={fieldCls} />
        </div>
        <div>
          <label htmlFor="f-email" className="t-label text-foreground">Email</label>
          <input id="f-email" name="email" type="email" autoComplete="email" inputMode="email" required aria-required="true" aria-invalid={!!errors.email} aria-describedby={err("email")} placeholder="name@company.com" className={fieldCls} />
          {errors.email && <p id="email-err" className="t-small mt-1 text-red-800">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="f-phone" className="t-label text-foreground">Phone (optional)</label>
          <input id="f-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" className={fieldCls} />
        </div>
      </div>

      <div>
        <label htmlFor="f-type" className="t-label text-foreground">What is the enquiry about? (optional)</label>
        <select id="f-type" name="type" defaultValue="" className={fieldCls}>
          <option value="">Choose a service</option>
          {services.map((s) => <option key={s.id} value={s.name}>{s.name}</option>)}
          <option value="Something else">Something else</option>
        </select>
      </div>

      <div>
        <label htmlFor="f-message" className="t-label text-foreground">Project details</label>
        <textarea id="f-message" name="message" rows={6} required aria-required="true" aria-invalid={!!errors.message} aria-describedby={`msg-help ${err("message") ?? ""}`.trim()} className={fieldCls} />
        <p id="msg-help" className="t-small mt-1 text-muted">The type of space, the city and your timeline help us respond faster.</p>
        {errors.message && <p id="message-err" className="t-small mt-1 text-red-800">{errors.message}</p>}
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <button type="submit" className="btn btn-solid t-btn justify-center sm:w-auto"><span>Open email to send</span></button>
        <p className="t-small text-muted">This opens your email app with the enquiry filled in. Nothing is sent until you press send there.</p>
      </div>

      <p role="status" className={`t-small ${sent ? "border-l-4 border-accent bg-secondary p-4 text-foreground" : "sr-only"}`}>
        {sent && <>Your email app should open with the enquiry ready to send. If it does not, write to <a className="underline" href={CONTACT.emailHref}>{CONTACT.email}</a> or call <a className="underline tabular" href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>.</>}
      </p>
    </form>
  );
}
