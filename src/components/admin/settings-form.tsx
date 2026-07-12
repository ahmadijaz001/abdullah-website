"use client";

import * as React from "react";
import { saveContactSettings } from "@/app/admin/actions";
import type { ContactSettings } from "@/lib/site-settings";
import { TextField, TextareaField, SaveBar } from "@/components/admin/fields";

export function SettingsForm({ initial }: { initial: ContactSettings }) {
  const [form, setForm] = React.useState(initial);
  const [saving, setSaving] = React.useState(false);
  const [saved, setSaved] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  function set<K extends keyof ContactSettings>(key: K, value: ContactSettings[K]) {
    setForm((f) => ({ ...f, [key]: value }));
    setSaved(false);
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    const result = await saveContactSettings(form);
    if (result.ok) setSaved(true);
    else setError(result.error);
    setSaving(false);
  }

  return (
    <form
      onSubmit={onSubmit}
      className="mt-6 rounded-xl border border-border/70 bg-white p-6 shadow-soft"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          label="WhatsApp number"
          hint="Digits only, international format, no + or spaces — e.g. 923120045566."
          value={form.whatsappNumber}
          onChange={(e) => set("whatsappNumber", e.target.value)}
        />
        <TextField
          label="Phone (as shown on the site)"
          hint="e.g. +92 312 0045566"
          value={form.phoneDisplay}
          onChange={(e) => set("phoneDisplay", e.target.value)}
        />
        <TextField
          label="Public email"
          hint="Shown in the footer, contact page and legal pages."
          type="email"
          value={form.email}
          onChange={(e) => set("email", e.target.value)}
        />
        <TextField
          label="Lead notification email"
          hint="New form submissions are emailed here."
          type="email"
          value={form.adminEmail}
          onChange={(e) => set("adminEmail", e.target.value)}
        />
        <TextareaField
          className="sm:col-span-2"
          label="Default WhatsApp message"
          hint="Pre-filled in the visitor's WhatsApp when they tap any WhatsApp button."
          rows={3}
          value={form.whatsappDefaultMessage}
          onChange={(e) => set("whatsappDefaultMessage", e.target.value)}
        />
        <TextField
          label="Support hours"
          hint="Free text, shown on the contact page."
          value={form.hours}
          onChange={(e) => set("hours", e.target.value)}
        />
        <TextField
          label="Address line"
          hint="Shown on the contact page, e.g. your service area."
          value={form.addressLine1}
          onChange={(e) => set("addressLine1", e.target.value)}
        />
      </div>
      <SaveBar saving={saving} error={error} saved={saved} />
    </form>
  );
}
