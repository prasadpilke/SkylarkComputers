"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { courses } from "@/data/courses";
import { site } from "@/data/site";
import type { FormType } from "@/lib/schema";
import { forgetStudent, savedStudent, saveStudent, startDownload } from "@/lib/student";
import { CustomSelect } from "../ui/CustomSelect";

export const SENT_KEY = "skylark:sent";
const timingOptions = ["Morning (8 AM to 12 PM)", "Afternoon (12 PM to 4 PM)", "Evening (4 PM to 8 PM)", "Weekend"].map((v) => ({ value: v, label: v }));
const modeOptions = ["Classroom in Nigdi", "Live hybrid (online)"].map((v) => ({ value: v, label: v }));
const courseOptions = courses.map((c) => ({ value: c.slug, label: c.title }));

type Reply = { ok: boolean; status: number; error?: string; token?: string; retryAfter?: number };

async function post(url: string, body: unknown): Promise<Reply> {
  try {
    const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const data = await res.json().catch(() => ({}));
    return { token: data.token, ok: res.ok, status: res.status, error: res.ok ? undefined : (data.error ?? "Something went wrong. Please try again."), retryAfter: Number(res.headers.get("retry-after")) || undefined };
  } catch {
    return { ok: false, status: 0, error: "No connection. Check your network and try again." };
  }
}

export function ContactFallback() {
  return (
    <p className="text-sm">
      Or <a className="link" href={site.phoneHref}>call</a> or <a className="link" href={site.whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp</a> {site.phone}.
    </p>
  );
}

export function LeadFlow({ formType, submitLabel = "Send OTP", defaultCourse = "", messageLabel = "Message (optional)", preferences, topic, downloaded }: {
  formType: FormType; submitLabel?: string; defaultCourse?: string; messageLabel?: string; preferences?: boolean;
  /** Added to the page address we store, when one page has forms for different things. */
  topic?: string;
  /** The syllabus is already downloading for a student who verified earlier, so start at the last step. */
  downloaded?: boolean;
}) {
  const [v, setV] = useState({ name: "", mobile: "", email: "", course: defaultCourse, message: "", consent: false, website_url: "", batchPreference: "", learningMode: "" });
  const [step, setStep] = useState<"details" | "code" | "done">(downloaded ? "done" : "details");
  const [known, setKnown] = useState(""); // the email verified earlier on this device
  const [sent, setSent] = useState({ token: "", to: "" });
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [wait, setWait] = useState(0);
  const codeRef = useRef<HTMLInputElement>(null);
  const working = useRef(false); // stops a double tap before the button is disabled

  useEffect(() => {
    const t = window.setTimeout(() => {
      const student = savedStudent();
      if (!student) return;
      setKnown(student.email);
      setV((c) => (c.name || c.mobile || c.email ? c : { ...c, name: student.name, mobile: student.mobile, email: student.email }));
    });
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (wait <= 0) return;
    const t = window.setTimeout(() => setWait((w) => w - 1), 1000);
    return () => window.clearTimeout(t);
  }, [wait]);

  useEffect(() => {
    if (step === "code") codeRef.current?.focus();
  }, [step]);

  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setV((c) => ({ ...c, [k]: e.target.value }));

  const syllabus = formType === "syllabus";
  const email = v.email.trim().toLowerCase();
  const verified = !!known && known === email;
  const to = `${email} ${v.mobile.trim()}`; // a code belongs to one email and mobile

  async function sendCode() {
    const res = await post("/api/otp/send", { ...v, formType });
    if (!res.ok) {
      if (res.status === 429 && res.retryAfter && res.retryAfter <= 60) setWait(res.retryAfter);
      return setError(res.error!);
    }
    setSent({ token: res.token!, to });
    setOtp("");
    setWait(45);
    setStep("code");
  }

  /** Returns false when the server does not know this student any more and a code is needed. */
  async function send(proof: { token: string; otp: string }): Promise<boolean> {
    const res = await post(syllabus ? "/api/syllabus-lead" : "/api/enquiry", { ...v, ...proof, formType, pageSource: window.location.pathname + (topic ? `#${topic}` : "") });
    if (res.status === 401) return false;
    if (!res.ok) {
      setError(res.error!);
      return true;
    }
    try {
      sessionStorage.setItem(SENT_KEY, "1");
    } catch {}
    saveStudent({ name: v.name.trim(), mobile: v.mobile.trim(), email });
    setKnown(email);
    if (syllabus) startDownload(v.course);
    setStep("done");
    return true;
  }

  /** For the next person on a shared computer. */
  function forget() {
    forgetStudent();
    setKnown("");
    setV((c) => ({ ...c, name: "", mobile: "", email: "" }));
  }

  function startAgain() {
    if (syllabus) forget();
    setV((c) => ({ ...c, message: "", consent: false }));
    setError("");
    setStep("details");
  }

  async function submitDetails() {
    const { detailsSchema } = await import("@/lib/schema");
    const check = detailsSchema.safeParse({ ...v, formType });
    if (!check.success) return setError(check.error.issues[0].message);
    if (verified) {
      if (await send({ token: "", otp: "" })) return;
      forgetStudent();
      setKnown("");
    }
    if (sent.to === to && wait > 0) return setStep("code"); // the last code still works
    await sendCode();
  }

  async function submitCode() {
    if (otp.length !== 6) return setError("Enter the 6-digit code");
    if (!(await send({ token: sent.token, otp }))) setError("Please ask for a new code.");
  }

  async function run(action: () => Promise<void>) {
    if (working.current) return;
    working.current = true;
    setBusy(true);
    setError("");
    await action().finally(() => {
      working.current = false;
      setBusy(false);
    });
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    void run(step === "code" ? submitCode : submitDetails);
  };

  const alert = (
    <div role="alert" className="empty:hidden">
      {error && (<><p className="text-sm font-semibold text-danger">{error}</p><ContactFallback /></>)}
    </div>
  );

  if (step === "done") {
    return (
      <div role="status" className="border-l-2 border-ok pl-4">
        <p className="font-semibold text-ink">{syllabus ? "Your syllabus is downloading." : "Your request has reached us."}</p>
        <p className="mt-1 text-sm">{syllabus ? "Your email is verified, so you can now download any course syllabus without a code." : "We will call you on the mobile number you gave."}</p>
        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          {syllabus && <button type="button" className="btn btn-quiet" onClick={() => startDownload(v.course)}>Download again</button>}
          <button type="button" className="link cursor-pointer" onClick={startAgain}>{syllabus ? "Use a different email" : "Send another enquiry"}</button>
        </div>
      </div>
    );
  }

  if (step === "code") {
    return (
      <form onSubmit={submit} noValidate className="form-compact grid gap-3">
        <p className="text-sm" role="status">We emailed a 6-digit code to <strong className="break-all text-ink">{email}</strong>. Not there? Check your spam folder.</p>
        <label className="block">
          <span className="mb-1 block text-[13px] font-semibold text-ink">Email code</span>
          <input ref={codeRef} className="field !text-xl font-mono tracking-[0.4em]" inputMode="numeric" autoComplete="one-time-code" value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))} />
        </label>
        {alert}
        <button type="submit" disabled={busy} className="btn btn-primary">{busy ? "Please wait..." : "Verify & Submit"}</button>
        <div className="flex flex-wrap justify-between gap-3 text-sm">
          <button type="button" className="link cursor-pointer" disabled={busy} onClick={() => { setStep("details"); setError(""); }}>Change email or mobile</button>
          <button type="button" className="link cursor-pointer disabled:cursor-default disabled:no-underline disabled:opacity-70" disabled={wait > 0 || busy} onClick={() => void run(sendCode)}>{wait > 0 ? `Resend OTP in ${wait}s` : "Resend OTP"}</button>
        </div>
      </form>
    );
  }

  const span = "sm:col-span-2";
  return (
    <form onSubmit={submit} noValidate className="form-compact grid grid-cols-1 gap-3 sm:grid-cols-2">
      {/* A trap for bots. Read-only, so a browser or password manager never fills it for a real visitor. */}
      <div aria-hidden className="absolute h-0 w-0 overflow-hidden"><input name="website_url" tabIndex={-1} autoComplete="off" readOnly value={v.website_url} onChange={set("website_url")} /></div>
      <label className="block min-w-0"><span className="mb-1 block text-[13px] font-semibold text-ink">Full name</span><input className="field" autoComplete="name" maxLength={60} value={v.name} onChange={set("name")} required /></label>
      <label className="block min-w-0"><span className="mb-1 block text-[13px] font-semibold text-ink">Mobile number</span><input className="field" type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={10} placeholder="10 digits" value={v.mobile} onChange={set("mobile")} required /></label>
      <label className={`block min-w-0 ${span}`}><span className="mb-1 block text-[13px] font-semibold text-ink">Email</span><input className="field" type="email" autoComplete="email" maxLength={120} value={v.email} onChange={set("email")} required /></label>
      <div className={`min-w-0 ${span}`}><CustomSelect label="Course" options={courseOptions} value={v.course} onChange={(course) => setV((c) => ({ ...c, course }))} placeholder="Choose a course" /></div>
      {preferences && (
        <>
          <CustomSelect label="Preferred timing" options={timingOptions} value={v.batchPreference} onChange={(batchPreference) => setV((c) => ({ ...c, batchPreference }))} placeholder="Any time" />
          <CustomSelect label="Learning mode" options={modeOptions} value={v.learningMode} onChange={(learningMode) => setV((c) => ({ ...c, learningMode }))} placeholder="Either" />
        </>
      )}
      {formType !== "syllabus" && (
        <label className={`block min-w-0 ${span}`}><span className="mb-1 block text-[13px] font-semibold text-ink">{messageLabel}</span><textarea className="field resize-y" rows={1} maxLength={600} value={v.message} onChange={set("message")} /></label>
      )}
      <label className={`flex items-start gap-3 text-sm ${span}`}>
        <input type="checkbox" className="mt-0.5 size-5 shrink-0 accent-(--accent-text)" checked={v.consent} onChange={(e) => setV((c) => ({ ...c, consent: e.target.checked }))} />
        <span>I agree to be contacted about my enquiry. <Link href="/privacy" className="link">Privacy policy</Link></span>
      </label>
      <div className={`grid gap-2 ${span}`}>
        {alert}
        <button type="submit" disabled={busy} className="btn btn-primary">{busy ? "Please wait..." : verified ? "Submit" : submitLabel}</button>
        {verified && (
          <p className="text-xs text-muted">
            Your email is already verified, so no code is needed. <button type="button" className="link cursor-pointer" onClick={forget}>Not you?</button>
          </p>
        )}
      </div>
    </form>
  );
}
