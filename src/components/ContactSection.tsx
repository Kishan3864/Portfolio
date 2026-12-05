"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, Loader2, Mail, Send } from "lucide-react";
import { profile } from "@/lib/profile";
import { COOLDOWN_SECONDS, validateContact, type ContactErrors } from "@/lib/validation";
import portfolio from "@/app/portfolio.module.css";
import styles from "./contact.module.css";

const contactFields = [
  { name: "name", label: "Your name", type: "text", autoComplete: "name", placeholder: "Jane Smith" },
  { name: "email", label: "Email address", type: "email", autoComplete: "email", placeholder: "jane@gmail.com" },
  { name: "phone", label: "Phone number", type: "tel", autoComplete: "tel", placeholder: "+91 98765 43210" },
] as const;

function FieldError({ id, message }: { id: string; message?: string }) {
  return message ? <p id={id} className={styles.error}>{message}</p> : null;
}

const COOLDOWN_KEY = "contact_cooldown_until";

// Local cooldown persistence for instant UI. The 15-minute limit itself is
// enforced by the server (per IP + email), so incognito or another device
// still gets blocked — this just shows the countdown without a round trip.
// Both helpers deal in an absolute "locked until" timestamp. Storage is only a
// cache so a reload stays locked before the server answers — the live deadline
// is held in memory, so the lock survives storage being unavailable entirely
// (private windows, blocked site data), which is the case that matters most.
function readCooldownUntil(): number {
  try {
    return Number(localStorage.getItem(COOLDOWN_KEY) || 0);
  } catch {
    return 0;
  }
}

function writeCooldownUntil(until: number) {
  try {
    localStorage.setItem(COOLDOWN_KEY, String(until));
  } catch {
    // storage unavailable (private mode etc.) — server still enforces it
  }
}

function secondsUntil(deadline: number): number {
  return Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
}

export default function ContactSection() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [fieldErrors, setFieldErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");
  const [cooldownLeft, setCooldownLeft] = useState(0);

  // The authoritative deadline for this tab. Never moves earlier, so a stale
  // storage value can't unlock a visitor the server still considers blocked.
  const deadlineRef = useRef(0);

  const lockUntil = (until: number) => {
    if (until <= deadlineRef.current) return;
    deadlineRef.current = until;
    writeCooldownUntil(until);
    setCooldownLeft(secondsUntil(until));
  };

  const startCooldown = (seconds: number) =>
    lockUntil(Date.now() + seconds * 1000);

  // Ask the SERVER whether this visitor is still on cooldown. localStorage is
  // empty in a new incognito window, so this is what keeps the button locked
  // there too — the limit is tracked per IP (and per email) in the database.
  const syncCooldownFromServer = async (email?: string) => {
    try {
      const qs = email ? `?email=${encodeURIComponent(email)}` : "";
      const res = await fetch(`/api/contact${qs}`, { cache: "no-store" });
      const data = await res.json().catch(() => ({}));
      const remaining = Number(data.retryAfterSeconds) || 0;
      if (remaining > 0) startCooldown(remaining);
    } catch {
      // offline or blocked — POST still enforces the limit
    }
  };

  // Restore the cached deadline, confirm it with the server, then tick down
  // from the in-memory deadline (not from storage).
  useEffect(() => {
    lockUntil(readCooldownUntil());
    void syncCooldownFromServer();
    const t = setInterval(
      () => setCooldownLeft(secondsUntil(deadlineRef.current)),
      1000
    );
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setField = (field: keyof typeof formState) => (value: string) => {
    setFormState((s) => ({ ...s, [field]: value }));
    // Clear the field's error as soon as the visitor edits it.
    setFieldErrors((e) => (e[field] ? { ...e, [field]: undefined } : e));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (cooldownLeft > 0 || status === "sending") return;

    // Client-side validation mirrors the server exactly (shared module).
    const { errors, values } = validateContact(formState);
    if (Object.values(errors).some(Boolean)) {
      setFieldErrors(errors);
      setStatus("error");
      setFeedback("Please fix the highlighted fields and try again.");
      return;
    }

    setFieldErrors({});
    setStatus("sending");
    setFeedback("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setStatus("success");
        setFormState({ name: "", email: "", phone: "", message: "" });
        startCooldown(Number(data.cooldownSeconds) || COOLDOWN_SECONDS);
      } else if (res.status === 429) {
        setStatus("error");
        setFeedback(data.error || "Please wait a few minutes before sending another message.");
        startCooldown(Number(data.retryAfterSeconds) || COOLDOWN_SECONDS);
      } else {
        setStatus("error");
        if (data.errors) setFieldErrors(data.errors as ContactErrors);
        setFeedback(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again, or email me directly.");
    }
  };

  return (
    <section id="contact" className={styles.contact} aria-labelledby="contact-title">
      <div className={`${portfolio.wrap} ${styles.panel}`}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>Get in touch</p>
          <h2 id="contact-title">Let’s discuss <em>your project.</em></h2>
          <p>Tell me what you want to build or what’s slowing your team down. You can also ask for a walkthrough of a project in the portfolio.</p>
          <a className={styles.email} href={`mailto:${profile.email}`}>
            <Mail size={20} aria-hidden="true" />
            <span><small>Email me directly</small><strong>{profile.email}</strong></span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>

        {cooldownLeft > 0 ? (
          <div className={`${styles.formPanel} ${styles.confirmation}`} role="status">
            <CheckCircle2 size={30} aria-hidden="true" />
            <h3>{status === "success" ? "Message received" : "A message was sent recently"}</h3>
            <p>{status === "success" ? "Thanks for reaching out. I’ll reply by email." : "You can send another message after the 15-minute wait, or reach me directly by email."}</p>
            <a href={`mailto:${profile.email}`}>Email me <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        ) : (
          <form className={styles.formPanel} onSubmit={handleSubmit} noValidate aria-labelledby="inquiry-title" aria-busy={status === "sending"}>
            <div className={styles.formHeading}>
              <h3 id="inquiry-title">Send a message</h3>
              <p>All fields are required.</p>
            </div>
            <div className={styles.formFields}>
              {contactFields.map(({ name, label, ...inputProps }) => (
                <div key={name} className={name === "phone" ? `${styles.field} ${styles.fullField}` : styles.field}>
                  <label htmlFor={`contact-${name}`}>{label}</label>
                  <input
                    {...inputProps}
                    id={`contact-${name}`}
                    name={name}
                    value={formState[name]}
                    onChange={(event) => setField(name)(event.target.value)}
                    onBlur={name === "email" ? (event) => {
                      const email = event.target.value.trim().toLowerCase();
                      if (email.includes("@")) void syncCooldownFromServer(email);
                    } : undefined}
                    aria-invalid={!!fieldErrors[name]}
                    aria-describedby={fieldErrors[name] ? `err-${name}` : undefined}
                    required
                  />
                  <FieldError id={`err-${name}`} message={fieldErrors[name]} />
                </div>
              ))}
              <div className={`${styles.field} ${styles.fullField}`}>
                <label htmlFor="contact-message">Project details</label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formState.message}
                  onChange={(event) => setField("message")(event.target.value)}
                  placeholder="What would you like to build?"
                  rows={4}
                  aria-invalid={!!fieldErrors.message}
                  aria-describedby={fieldErrors.message ? "err-message" : undefined}
                  required
                />
                <FieldError id="err-message" message={fieldErrors.message} />
              </div>
            </div>
            {feedback && status === "error" && <p className={styles.formError} role="alert">{feedback}</p>}
            <button type="submit" className={styles.submit} disabled={status === "sending"}>
              {status === "sending" ? <>Sending… <Loader2 size={16} className={styles.spinner} aria-hidden="true" /></> : <>Send message <Send size={16} aria-hidden="true" /></>}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}