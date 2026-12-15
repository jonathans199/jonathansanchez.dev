"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { LIMITS, validateContact, type ContactField, type ContactResponse } from "./contract";

type Turnstile = {
  render: (container: HTMLElement, options: Record<string, unknown>) => string;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

type Status = { kind: "idle" | "pending" | "success" | "error"; text: string };

const SITE_KEY = process.env.NEXT_PUBLIC_CF_TURNSTILE_SITE_KEY;
const SCRIPT_ID = "cf-turnstile-script";
const SCRIPT_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
const FIELDS: ContactField[] = ["name", "email", "message"];

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const widgetRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const token = useRef("");
  const [status, setStatus] = useState<Status>({ kind: "idle", text: "" });
  const [fieldError, setFieldError] = useState<{ field: ContactField; text: string } | null>(null);
  const [checkProblem, setCheckProblem] = useState(SITE_KEY ? "" : "The spam check is not set up, so this form can't send right now. Please use LinkedIn below.");

  useEffect(() => {
    if (!SITE_KEY) return;
    const siteKey = SITE_KEY;
    let cancelled = false;

    const render = () => {
      if (cancelled || !widgetRef.current || !window.turnstile || widgetId.current) return;
      widgetId.current = window.turnstile.render(widgetRef.current, {
        sitekey: siteKey,
        theme: "dark",
        size: "flexible",
        callback: (t: string) => { token.current = t; setCheckProblem(""); },
        "expired-callback": () => { token.current = ""; },
        "error-callback": (code: string) => { console.error("Turnstile error:", code); token.current = ""; setCheckProblem("The spam check hit a problem. Reload the page or use LinkedIn below."); },
      });
    };

    if (window.turnstile) {
      render();
    } else {
      let script = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
      if (!script) {
        script = document.createElement("script");
        script.id = SCRIPT_ID;
        script.src = SCRIPT_SRC;
        script.async = true;
        document.head.appendChild(script);
      }
      script.addEventListener("load", render);
      script.addEventListener("error", () => setCheckProblem("The spam check could not load. Check any content blockers, or use LinkedIn below."));
    }

    return () => {
      cancelled = true;
      if (widgetId.current && window.turnstile) window.turnstile.remove(widgetId.current);
      widgetId.current = null;
      token.current = "";
    };
  }, []);

  // Tokens are single use, so get a fresh one after every server round trip
  const resetCheck = () => {
    token.current = "";
    if (widgetId.current && window.turnstile) window.turnstile.reset(widgetId.current);
  };

  const fail = (text: string, field?: ContactField) => {
    // Field errors sit under the field and are read on focus, so the status line stays empty
    setStatus({ kind: "error", text: field ? "" : text });
    setFieldError(field ? { field, text } : null);
    if (field) formRef.current?.querySelector<HTMLElement>(`[name="${field}"]`)?.focus();
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status.kind === "pending") return;
    const data = new FormData(e.currentTarget);
    const read = (k: string) => String(data.get(k) ?? "").trim();
    const input = { name: read("name"), email: read("email"), message: read("message") };

    const invalid = validateContact(input);
    if (invalid) return fail(invalid.error, invalid.field);
    if (!token.current) return fail("Please complete the spam check above, then send again.");

    setFieldError(null);
    setStatus({ kind: "pending", text: "Sending your message…" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...input, website: read("website"), "cf-turnstile-response": token.current }),
      });
      const body = (await res.json().catch(() => ({ error: "Unexpected reply from the server." }))) as ContactResponse;
      if (res.ok) {
        formRef.current?.reset();
        setStatus({ kind: "success", text: "Thanks, your message is on its way. I'll get back to you soon." });
      } else {
        fail("error" in body ? body.error : "Your message could not be sent.", "error" in body ? body.field : undefined);
      }
    } catch (error) {
      console.error("Contact form submit failed:", error);
      fail("Your message could not be sent. Check your connection and try again.");
    } finally {
      resetCheck();
    }
  };

  const pending = status.kind === "pending";
  const errProps = (field: ContactField) =>
    fieldError?.field === field ? { "aria-invalid": true, "aria-describedby": `cf-${field}-err` } : {};

  return (
    <form ref={formRef} className="cf" onSubmit={onSubmit} noValidate aria-label="Contact form" aria-busy={pending}>
      <div className="cf-row">
        {FIELDS.slice(0, 2).map((field) => (
          <div key={field} className="cf-field">
            <label htmlFor={`cf-${field}`}>{field === "name" ? "Name" : "Email"}</label>
            <input
              id={`cf-${field}`}
              name={field}
              type={field === "email" ? "email" : "text"}
              autoComplete={field}
              maxLength={LIMITS[field]}
              required
              {...errProps(field)}
            />
            {fieldError?.field === field && <p id={`cf-${field}-err`} className="cf-err">{fieldError.text}</p>}
          </div>
        ))}
      </div>
      <div className="cf-field">
        <label htmlFor="cf-message">Message</label>
        <textarea id="cf-message" name="message" rows={6} maxLength={LIMITS.message} required {...errProps("message")} />
        {fieldError?.field === "message" && <p id="cf-message-err" className="cf-err">{fieldError.text}</p>}
      </div>

      <div className="cf-hp" aria-hidden="true">
        <label htmlFor="cf-website">Leave this field empty</label>
        <input id="cf-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {SITE_KEY && <div ref={widgetRef} className="cf-check" />}
      {checkProblem && <p className="cf-note" id="cf-check-note">{checkProblem}</p>}

      <div className="cf-actions">
        <button type="submit" className="pill" disabled={pending || !SITE_KEY} aria-describedby={checkProblem ? "cf-check-note" : undefined}>
          {pending ? "Sending…" : "Send message"}
        </button>
        <p className={`cf-status ${status.kind}`} role="status" aria-live="polite">{status.text}</p>
      </div>
    </form>
  );
}
