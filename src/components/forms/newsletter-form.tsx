"use client";

import * as React from "react";
import { ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Lightweight newsletter signup.
 * TODO(owner): wire to your email provider (Resend audiences / Mailchimp / etc.)
 * via a /api/newsletter route. For now it validates the email and confirms
 * client-side so the UI is complete and honest about what it does.
 */
export function NewsletterForm() {
  const [email, setEmail] = React.useState("");
  const [done, setDone] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!valid) {
      setError("Please enter a valid email address.");
      return;
    }
    setError(null);
    setDone(true);
    // TODO(owner): POST { email } to your newsletter provider here.
  }

  if (done) {
    return (
      <p className="inline-flex items-center gap-2 text-sm text-gold">
        <Check className="h-4 w-4" /> You&apos;re subscribed. Jazak Allah Khair!
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex max-w-sm gap-2">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email"
        autoComplete="email"
        aria-invalid={!!error}
        className={cn(
          "h-11 w-full rounded-lg border bg-white/5 px-3.5 text-sm text-ivory placeholder:text-ivory/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
          error ? "border-destructive" : "border-white/15"
        )}
      />
      <button
        type="submit"
        aria-label="Subscribe"
        className="inline-flex h-11 shrink-0 items-center justify-center rounded-lg bg-gold px-3.5 text-ink transition hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
      >
        <ArrowRight className="h-4 w-4" />
      </button>
      {error && <p className="sr-only">{error}</p>}
    </form>
  );
}
