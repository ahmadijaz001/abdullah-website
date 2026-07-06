"use client";

import * as React from "react";
import { Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Shared building blocks for the /admin forms. */

export function Field({
  label,
  hint,
  children,
  className,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <Label>{label}</Label>
      <div className="mt-1.5">{children}</div>
      {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

export function TextField({
  label,
  hint,
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: string }) {
  return (
    <Field label={label} hint={hint} className={className}>
      <Input {...props} />
    </Field>
  );
}

export function TextareaField({
  label,
  hint,
  className,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string; hint?: string }) {
  return (
    <Field label={label} hint={hint} className={className}>
      <Textarea {...props} />
    </Field>
  );
}

export const adminSelectClass =
  "flex h-11 w-full rounded-lg border border-input bg-white px-3.5 text-sm text-ink shadow-sm focus-visible:border-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60";

export function SelectField({
  label,
  hint,
  options,
  className,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  hint?: string;
  options: { value: string; label: string }[];
}) {
  return (
    <Field label={label} hint={hint} className={className}>
      <select className={adminSelectClass} {...props}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </Field>
  );
}

/** Edits a string[] as a textarea with one item per line. */
export function ListField({
  label,
  hint = "One item per line.",
  value,
  onChange,
  rows = 4,
  className,
}: {
  label: string;
  hint?: string;
  value: string[];
  onChange: (items: string[]) => void;
  rows?: number;
  className?: string;
}) {
  const [text, setText] = React.useState(value.join("\n"));
  return (
    <Field label={label} hint={hint} className={className}>
      <Textarea
        rows={rows}
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          onChange(
            e.target.value
              .split("\n")
              .map((s) => s.trim())
              .filter(Boolean)
          );
        }}
      />
    </Field>
  );
}

export function CheckboxField({
  label,
  checked,
  onChange,
  className,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  className?: string;
}) {
  return (
    <label className={cn("flex cursor-pointer items-center gap-2.5 text-sm text-ink", className)}>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-4 w-4 rounded border-input accent-emerald"
      />
      {label}
    </label>
  );
}

/** Multi-select rendered as a checkbox grid (used for related courses). */
export function ChecklistField({
  label,
  hint,
  options,
  value,
  onChange,
  className,
}: {
  label: string;
  hint?: string;
  options: { value: string; label: string }[];
  value: string[];
  onChange: (values: string[]) => void;
  className?: string;
}) {
  return (
    <Field label={label} hint={hint} className={className}>
      <div className="grid gap-1.5 rounded-lg border border-input bg-white p-3 sm:grid-cols-2">
        {options.map((o) => (
          <CheckboxField
            key={o.value}
            label={o.label}
            checked={value.includes(o.value)}
            onChange={(checked) =>
              onChange(checked ? [...value, o.value] : value.filter((v) => v !== o.value))
            }
          />
        ))}
      </div>
    </Field>
  );
}

/** Save button + error/success feedback, shared by every admin form. */
export function SaveBar({
  saving,
  error,
  saved,
  children,
}: {
  saving: boolean;
  error: string | null;
  saved?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div className="sticky bottom-0 -mx-6 mt-8 flex items-center gap-4 border-t border-border/70 bg-white/95 px-6 py-4 backdrop-blur">
      <Button type="submit" variant="gold" disabled={saving}>
        {saving ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Saving…
          </>
        ) : (
          "Save"
        )}
      </Button>
      {children}
      {error && <p className="text-sm font-medium text-destructive">{error}</p>}
      {saved && !error && <p className="text-sm font-medium text-emerald">Saved ✓</p>}
    </div>
  );
}
