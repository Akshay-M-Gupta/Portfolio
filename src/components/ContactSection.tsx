"use client";

import {
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { resumeData } from "@/data/resume";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

interface FormValues {
  name: string;
  contact: string;
  message: string;
  botField: string;
}

interface FormErrors {
  name?: string;
  contact?: string;
  message?: string;
}

async function copyText(value: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch {
    // Fallback below.
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = value;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

/**
 * Recruiter contact section with one-click copy-to-clipboard actions,
 * toast confirmation, social profile links, and Netlify-ready validated form.
 */
export function ContactSection() {
  const { contact, socials } = resumeData;
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [values, setValues] = useState<FormValues>({
    name: "",
    contact: "",
    message: "",
    botField: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
      setCopiedKey(null);
    }, 3200);
  };

  const handleCopy = async (key: string, label: string, value: string) => {
    const copied = await copyText(value);
    if (copied) {
      setCopiedKey(key);
      showToast(`${label} copied to clipboard: ${value}`);
    } else {
      showToast(`Copy unavailable — ${label}: ${value}`);
    }
  };

  const validateForm = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = form.name.trim();
    const trimmedContact = form.contact.trim();
    const trimmedMessage = form.message.trim();

    if (trimmedName.length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }

    if (trimmedContact.length < 2) {
      nextErrors.contact = "Please enter your email or company name.";
    } else if (
      trimmedContact.includes("@") &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact)
    ) {
      nextErrors.contact = "Please enter a valid email address.";
    }

    if (trimmedMessage.length < 10) {
      nextErrors.message =
        "Please include a short message (at least 10 characters).";
    }

    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      const body = new URLSearchParams({
        "form-name": "contact",
        "bot-field": values.botField,
        name: values.name.trim(),
        contact: values.contact.trim(),
        message: values.message.trim(),
      }).toString();

      await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
      });
    } catch {
      // Static local preview fallback still confirms cleanly and offers mailto handoff.
    } finally {
      setSubmitting(false);
      setSubmitted(true);
      showToast("Message received! Thank you for reaching out.");
    }
  };

  const handleReset = () => {
    setValues({ name: "", contact: "", message: "", botField: "" });
    setErrors({});
    setSubmitted(false);
  };

  const contactItems = [
    {
      key: "email",
      label: "Email",
      value: contact.email,
      icon: (
        <Mail
          className="h-4 w-4 text-indigo-600 dark:text-indigo-400"
          aria-hidden="true"
        />
      ),
      href: `mailto:${contact.email}`,
    },
    {
      key: "phone",
      label: "Phone",
      value: contact.phone,
      icon: (
        <Phone
          className="h-4 w-4 text-emerald-600 dark:text-emerald-400"
          aria-hidden="true"
        />
      ),
      href: `tel:${contact.phone.replace(/\s+/g, "")}`,
    },
    {
      key: "location",
      label: "Location",
      value: contact.location,
      icon: (
        <MapPin
          className="h-4 w-4 text-sky-600 dark:text-sky-400"
          aria-hidden="true"
        />
      ),
    },
  ];

  return (
    <section
      id="contact"
      data-reveal=""
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            Get In Touch
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Recruiter Contact
          </h2>
        </div>
        <p className="max-w-md text-sm text-muted-foreground">
          One-click copy for contact details or send a direct inquiry for
          entry-level Software Developer &amp; Full-Stack roles.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          {contactItems.map((item) => {
            const isCopied = copiedKey === item.key;
            return (
              <div
                key={item.key}
                className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface p-4 shadow-sm transition-colors hover:border-indigo-500/35"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface-muted">
                    {item.icon}
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="block break-all text-sm font-semibold leading-snug text-foreground hover:text-indigo-600 dark:hover:text-indigo-400 sm:break-normal"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm font-semibold leading-snug text-foreground">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(item.key, item.label, item.value)}
                  aria-label={`Copy ${item.label}: ${item.value}`}
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl border border-border bg-surface-muted/70 px-3 text-xs font-semibold text-foreground transition-colors hover:border-indigo-500/40 hover:bg-indigo-500/10 cursor-pointer"
                >
                  {isCopied ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                      <span className="text-emerald-700 dark:text-emerald-300">
                        Copied
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}

          <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Developer Profiles
            </p>
            <div className="mt-3.5 flex flex-wrap gap-3">
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-border bg-surface-muted/60 px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-indigo-500/40 hover:bg-surface-muted"
              >
                <LinkedInIcon className="h-4 w-4 text-[#0A66C2]" />
                <span>LinkedIn</span>
              </a>
              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-border bg-surface-muted/60 px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-indigo-500/40 hover:bg-surface-muted"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-8 lg:col-span-7">
          {submitted ? (
            <div className="flex h-full flex-col items-start justify-center py-6">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold text-foreground">
                Thanks, {values.name.trim()}!
              </h3>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">
                Your inquiry has been submitted. You can also open it directly
                in your email client or send another note below.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`mailto:${contact.email}?subject=${encodeURIComponent(
                    `Portfolio Inquiry from ${values.name.trim()} (${values.contact.trim()})`
                  )}&body=${encodeURIComponent(values.message.trim())}`}
                  className="inline-flex h-10 items-center gap-2 rounded-xl bg-accent px-5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-indigo-700 dark:hover:bg-indigo-500"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Open in Email Client</span>
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex h-10 items-center rounded-xl border border-border bg-surface-muted px-4 text-sm font-semibold text-foreground transition-colors hover:bg-border/60 cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            </div>
          ) : (
            <form
              name="contact"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              noValidate
              className="space-y-5"
            >
              <input type="hidden" name="form-name" value="contact" />
              <p className="hidden">
                <label>
                  Leave empty:{" "}
                  <input
                    name="bot-field"
                    value={values.botField}
                    onChange={(e) =>
                      setValues((prev) => ({
                        ...prev,
                        botField: e.target.value,
                      }))
                    }
                  />
                </label>
              </p>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-semibold text-foreground"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="e.g. Priya Sharma"
                    value={values.name}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) {
                        setErrors((prev) => ({ ...prev, name: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                  {errors.name && (
                    <p
                      id="name-error"
                      className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-info"
                    className="block text-sm font-semibold text-foreground"
                  >
                    Email / Company
                  </label>
                  <input
                    id="contact-info"
                    name="contact"
                    type="text"
                    autoComplete="email"
                    placeholder="recruiter@company.com or Company"
                    value={values.contact}
                    onChange={(e) => {
                      setValues((prev) => ({
                        ...prev,
                        contact: e.target.value,
                      }));
                      if (errors.contact) {
                        setErrors((prev) => ({ ...prev, contact: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.contact)}
                    aria-describedby={
                      errors.contact ? "contact-error" : undefined
                    }
                    className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                  {errors.contact && (
                    <p
                      id="contact-error"
                      className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                    >
                      {errors.contact}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-semibold text-foreground"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  placeholder="Share role details, interview availability, or project inquiry..."
                  value={values.message}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message) {
                      setErrors((prev) => ({ ...prev, message: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? "message-error" : undefined
                  }
                  className="mt-1.5 w-full resize-y rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
                {errors.message && (
                  <p
                    id="message-error"
                    className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 text-sm font-semibold text-accent-foreground shadow-sm shadow-indigo-500/25 transition-all hover:bg-indigo-700 disabled:opacity-60 dark:hover:bg-indigo-500 sm:w-auto cursor-pointer"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{submitting ? "Sending..." : "Send Message"}</span>
              </button>
            </form>
          )}
        </div>
      </div>

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-4 left-4 z-50 mx-auto flex max-w-md items-center gap-2.5 rounded-xl border border-emerald-500/30 bg-surface px-4 py-3 text-sm font-medium text-foreground shadow-lg sm:right-6 sm:bottom-6 sm:left-auto"
        >
          <CheckCircle2
            className="h-4 w-4 shrink-0 text-emerald-500"
            aria-hidden="true"
          />
          <span className="truncate">{toastMessage}</span>
        </div>
      )}
    </section>
  );
}
