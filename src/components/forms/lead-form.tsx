"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, MessageCircle } from "lucide-react";
import { leadSchema, type LeadInput } from "@/lib/lead-schema";
import { ageGroups, countries } from "@/config/form-data";
import { courseOptions as staticCourseOptions } from "@/data/courses";
import { whatsappLink } from "@/config/contact";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

type LeadFormProps = {
  /** Where this submission came from (e.g. "hero", "course:hifz", "contact"). */
  source: string;
  /** Compact = name/email/phone/country only (homepage hero). */
  variant?: "compact" | "full";
  /** Pre-select a course (used on course pages). */
  defaultCourse?: string;
  className?: string;
  /** Heading shown above the form (full variant). */
  title?: string;
  subtitle?: string;
  /** Course picker options (from the CMS); falls back to the static list. */
  courseOptions?: string[];
};

function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null;
  return <p className="mt-1 text-xs font-medium text-destructive">{msg}</p>;
}

export function LeadForm({
  source,
  variant = "full",
  defaultCourse,
  className,
  title,
  subtitle,
  courseOptions = staticCourseOptions,
}: LeadFormProps) {
  const compact = variant === "compact";
  const [serverError, setServerError] = React.useState<string | null>(null);
  const [success, setSuccess] = React.useState<{ whatsapp: string } | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LeadInput>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      source,
      // Compact variant has no course/age selects, so default them to valid
      // values here — react-hook-form reads state, not hidden-input `value`.
      course: defaultCourse ?? (compact ? "Not sure yet — help me choose" : ""),
      country: "",
      ageGroup: compact ? "Adult (18+)" : "",
      company: "",
    },
  });

  async function onSubmit(values: LeadInput) {
    setServerError(null);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setServerError("Something went wrong. Please try again or message us on WhatsApp.");
        return;
      }
      setSuccess({ whatsapp: data.whatsapp ?? whatsappLink() });
    } catch {
      setServerError("Network error. Please try again or message us on WhatsApp.");
    }
  }

  if (success) {
    return (
      <div
        className={cn(
          "rounded-2xl border border-emerald/20 bg-white p-6 text-center shadow-soft sm:p-8",
          className
        )}
        role="status"
      >
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald" />
        <h3 className="mt-4 font-display text-2xl text-ink">Jazak Allah Khair!</h3>
        <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
          We&apos;ve received your request and will contact you shortly to arrange your{" "}
          <strong>3 free trial classes</strong>. For a faster reply, message us on WhatsApp now.
        </p>
        <Button asChild variant="whatsapp" className="mt-5">
          <a href={success.whatsapp} target="_blank" rel="noopener noreferrer">
            <MessageCircle className="h-4 w-4" /> Continue on WhatsApp
          </a>
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className={cn(
        "rounded-2xl border border-border/70 bg-white p-5 shadow-soft sm:p-6",
        className
      )}
    >
      {(title || subtitle) && (
        <div className="mb-4">
          {title && <h3 className="font-display text-xl text-ink">{title}</h3>}
          {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
        </div>
      )}

      {/* Honeypot — visually hidden, off the tab order. Bots fill it, humans don't. */}
      <div className="absolute left-[-9999px]" aria-hidden="true">
        <label htmlFor={`company-${source}`}>Company</label>
        <input id={`company-${source}`} tabIndex={-1} autoComplete="off" {...register("company")} />
      </div>

      <div className={cn("grid gap-4", !compact && "sm:grid-cols-2")}>
        <div className={cn(compact && "sm:col-span-1")}>
          <Label htmlFor={`name-${source}`}>Full name</Label>
          <Input
            id={`name-${source}`}
            placeholder="e.g. Aisha Khan"
            autoComplete="name"
            aria-invalid={!!errors.name}
            className="mt-1.5"
            {...register("name")}
          />
          <FieldError msg={errors.name?.message} />
        </div>

        <div>
          <Label htmlFor={`email-${source}`}>Email</Label>
          <Input
            id={`email-${source}`}
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            aria-invalid={!!errors.email}
            className="mt-1.5"
            {...register("email")}
          />
          <FieldError msg={errors.email?.message} />
        </div>

        <div>
          <Label htmlFor={`phone-${source}`}>Phone (with country code)</Label>
          <Input
            id={`phone-${source}`}
            type="tel"
            placeholder="+1 555 123 4567"
            autoComplete="tel"
            aria-invalid={!!errors.phone}
            className="mt-1.5"
            {...register("phone")}
          />
          <FieldError msg={errors.phone?.message} />
        </div>

        <div>
          <Label htmlFor={`country-${source}`}>Country</Label>
          <select
            id={`country-${source}`}
            aria-invalid={!!errors.country}
            className="mt-1.5 flex h-11 w-full rounded-lg border border-input bg-white px-3.5 text-sm text-ink shadow-sm focus-visible:border-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 aria-[invalid=true]:border-destructive"
            defaultValue=""
            {...register("country")}
          >
            <option value="" disabled>
              Select your country
            </option>
            {countries.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <FieldError msg={errors.country?.message} />
        </div>

        {!compact && (
          <>
            <div>
              <Label htmlFor={`ageGroup-${source}`}>Age group</Label>
              <select
                id={`ageGroup-${source}`}
                aria-invalid={!!errors.ageGroup}
                className="mt-1.5 flex h-11 w-full rounded-lg border border-input bg-white px-3.5 text-sm text-ink shadow-sm focus-visible:border-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 aria-[invalid=true]:border-destructive"
                defaultValue=""
                {...register("ageGroup")}
              >
                <option value="" disabled>
                  Select age group
                </option>
                {ageGroups.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
              <FieldError msg={errors.ageGroup?.message} />
            </div>

            <div>
              <Label htmlFor={`course-${source}`}>Course interested in</Label>
              <select
                id={`course-${source}`}
                aria-invalid={!!errors.course}
                className="mt-1.5 flex h-11 w-full rounded-lg border border-input bg-white px-3.5 text-sm text-ink shadow-sm focus-visible:border-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 aria-[invalid=true]:border-destructive"
                defaultValue={defaultCourse ?? ""}
                {...register("course")}
              >
                <option value="" disabled>
                  Select a course
                </option>
                {courseOptions.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <FieldError msg={errors.course?.message} />
            </div>

            <div className="sm:col-span-2">
              <Label htmlFor={`message-${source}`}>Message (optional)</Label>
              <Textarea
                id={`message-${source}`}
                placeholder="Tell us your goals, preferred times, or any questions."
                className="mt-1.5"
                {...register("message")}
              />
              <FieldError msg={errors.message?.message} />
            </div>
          </>
        )}
      </div>

      {/* Compact variant still needs course + age registered; their values come
          from defaultValues above. */}
      {compact && (
        <>
          <input type="hidden" {...register("course")} />
          <input type="hidden" {...register("ageGroup")} />
        </>
      )}

      {serverError && (
        <p className="mt-4 rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {serverError}
        </p>
      )}

      <Button
        type="submit"
        variant="gold"
        size="lg"
        disabled={isSubmitting}
        className="mt-5 w-full"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Sending…
          </>
        ) : (
          "Book My Free Trial"
        )}
      </Button>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        3 free trial classes · No card required · We&apos;ll reply within 24 hours.
      </p>
    </form>
  );
}
