"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { courses } from "@/data/courses";
import { site } from "@/data/site";
import type { FormType } from "@/lib/schema";
import { CustomSelect } from "../ui/CustomSelect";

export const SENT_KEY = "skylark:sent";
const REMEMBER_KEY = "skylark:visitor";
const timingOptions = ["Morning (8 AM to 12 PM)", "Afternoon (12 PM to 4 PM)", "Evening (4 PM to 8 PM)", "Weekend"].map((v) => ({ value: v, label: v }));
const modeOptions = ["Classroom in Nigdi", "Live hybrid (online)"].map((v) => ({ value: v, label: v }));
const courseOptions = courses.map((c) => ({ value: c.slug, label: c.title }));

async function post(url: string, body: unknown): Promise<{ ok: boolean; error?: string; token?: string; downloadToken?: string; retryAfter?: number }> {
  try {
    const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const data = await res.json().catch(() => ({}));
    return { ...data, ok: res.ok, error: res.ok ? undefined : (data.error ?? "Something went wrong. Please try again."), retryAfter: Number(res.headers.get("retry-after")) || undefined };
  } catch {
    return { ok: false, error: "No connection. Check your network and try again." };
  }
}

export function ContactFallback() {
  return (
    <p className="text-sm">
      Or <a className="link" href={site.phoneHref}>call</a> or <a className="link" href={site.whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp</a> {site.phone}.
    </p>
  );
}

function download(slug: string, token: string) {
  const a = document.createElement("a");
  a.href = `/api/syllabus/${slug}?token=${encodeURIComponent(token)}`;
  a.download = `skylark-${slug}-syllabus.pdf`;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export function LeadFlow({ formType, submitLabel = "Send OTP to Email", defaultCourse = "", messageLabel = "Message (optional)", preferences }: {
  formType: FormType; submitLabel?: string; defaultCourse?: string; messageLabel?: string; preferences?: boolean;
}) {
  const [v, setV] = useState({ name: "", mobile: "", email: "", course: defaultCourse, message: "", consent: false, website_url: "", timing: "", mode: "" });
  const [step, setStep] = useState<"details" | "code" | "done">("details");
  const [token, setToken] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [wait, setWait] = useState(0);
  const [downloadToken, setDownloadToken] = useState("");
  const codeRef = useRef<HTMLInputElement>(null);

  // Convenience only: prefill from earlier in this tab. It never grants access.
  useEffect(() => {
    const t = window.setTimeout(() => {
      try {
        const saved = JSON.parse(sessionStorage.getItem(REMEMBER_KEY) ?? "null");
        if (saved) setV((c) => (c.name || c.mobile || c.email ? c : { ...c, ...saved }));
      } catch {}
    });
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (step === "code") codeRef.current?.focus();
  }, [step]);

  useEffect(() => {
    if (wait <= 0) return;
    const t = window.setTimeout(() => setWait((w) => w - 1), 1000);
    return () => window.clearTimeout(t);
  }, [wait]);

  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setV((c) => ({ ...c, [k]: e.target.value }));

  async function sendCode() {
    setError("");
    const { detailsSchema } = await import("@/lib/schema");
    const check = detailsSchema.safeParse({ ...v, formType });
    if (!check.success) return setError(check.error.issues[0].message);
    setBusy(true);
    const res = await post("/api/otp/send", { ...v, formType });
    setBusy(false);
    if (!res.ok) {
      if (res.retryAfter && res.retryAfter <= 60) setWait(res.retryAfter);
      return setError(res.error!);
    }
    setToken(res.token!);
    setOtp("");
    setWait(45);
    setStep("code");
  }

  async function verify() {
    setError("");
    if (otp.length !== 6) return setError("Enter the 6-digit code");
    setBusy(true);
    const syllabus = formType === "syllabus";
    const res = await post(syllabus ? "/api/syllabus-lead" : "/api/enquiry", { ...v, formType, token, otp });
    setBusy(false);
    if (!res.ok) return setError(res.error!);
    try {
      sessionStorage.setItem(SENT_KEY, "1");
      sessionStorage.setItem(REMEMBER_KEY, JSON.stringify({ name: v.name, mobile: v.mobile, email: v.email }));
    } catch {}
    if (syllabus && res.downloadToken) {
      setDownloadToken(res.downloadToken);
      download(v.course, res.downloadToken);
    }
    setStep("done");
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!busy) void (step === "code" ? verify() : sendCode());
  };

  const alert = (
    <div role="alert" className="empty:hidden">
      {error && (<><p className="text-sm font-semibold text-danger">{error}</p><ContactFallback /></>)}
    </div>
  );

  if (step === "done") {
    return (
      <div role="status" className="border-l-2 border-ok pl-4">
        <p className="font-semibold text-ink">Email verified. Your request has reached us.</p>
        <p className="mt-1 text-sm">{formType === "syllabus" ? "Your syllabus is downloading." : "We will call your mobile number to confirm."}</p>
        {downloadToken && <button type="button" className="btn btn-quiet mt-3" onClick={() => download(v.course, downloadToken)}>Download again</button>}
      </div>
    );
  }

  if (step === "code") {
    return (
      <form onSubmit={submit} noValidate className="form-compact grid gap-3">
        <p className="text-sm" role="status">We emailed a 6-digit code to <strong className="break-all text-ink">{v.email}</strong>. It works for 5 minutes.</p>
        <label className="block">
          <span className="mb-1 block text-[13px] font-semibold text-ink">Email code</span>
          <input ref={codeRef} className="field !text-xl font-mono tracking-[0.4em]" inputMode="numeric" autoComplete="one-time-code" value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))} />
        </label>
        {alert}
        <button type="submit" disabled={busy} className="btn btn-primary">{busy ? "Checking..." : "Verify & Submit"}</button>
        <div className="flex flex-wrap justify-between gap-3 text-sm">
          <button type="button" className="link cursor-pointer" onClick={() => { setStep("details"); setError(""); }}>Change email or details</button>
          <button type="button" className="link cursor-pointer disabled:cursor-default disabled:no-underline disabled:opacity-70" disabled={wait > 0 || busy} onClick={sendCode}>
            {wait > 0 ? `Resend in ${wait}s` : "Resend code"}
          </button>
        </div>
      </form>
    );
  }

  const span = "sm:col-span-2";
  return (
    <form onSubmit={submit} noValidate className="form-compact grid grid-cols-1 gap-3 sm:grid-cols-2">
      <div aria-hidden className="absolute h-0 w-0 overflow-hidden"><input name="website_url" tabIndex={-1} autoComplete="off" value={v.website_url} onChange={set("website_url")} /></div>
      <label className="block min-w-0"><span className="mb-1 block text-[13px] font-semibold text-ink">Full name</span><input className="field" autoComplete="name" maxLength={60} value={v.name} onChange={set("name")} required /></label>
      <label className="block min-w-0"><span className="mb-1 block text-[13px] font-semibold text-ink">Mobile number</span><input className="field" type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={10} placeholder="10 digits" value={v.mobile} onChange={set("mobile")} required /></label>
      <label className={`block min-w-0 ${span}`}><span className="mb-1 block text-[13px] font-semibold text-ink">Email</span><input className="field" type="email" autoComplete="email" maxLength={120} value={v.email} onChange={set("email")} required /></label>
      <div className={`min-w-0 ${span}`}><CustomSelect label="Course" options={courseOptions} value={v.course} onChange={(course) => setV((c) => ({ ...c, course }))} placeholder="Choose a course" /></div>
      {preferences && (
        <>
          <CustomSelect label="Preferred timing" options={timingOptions} value={v.timing} onChange={(timing) => setV((c) => ({ ...c, timing }))} placeholder="Any time" />
          <CustomSelect label="Learning mode" options={modeOptions} value={v.mode} onChange={(mode) => setV((c) => ({ ...c, mode }))} placeholder="Either" />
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
        <button type="submit" disabled={busy || wait > 0} className="btn btn-primary">{busy ? "Sending..." : wait > 0 ? `Try again in ${wait}s` : submitLabel}</button>
      </div>
    </form>
  );
}
