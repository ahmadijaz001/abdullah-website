import { cache } from "react";
import { createSupabaseAdmin, hasAdminEnv } from "@/lib/supabase/server";
import { contactConfig } from "@/config/contact";

/**
 * Site-wide contact settings — editable at /admin/settings.
 * ───────────────────────────────────────────────────────────────────────────
 * Stored as a JSON document in the private "config" storage bucket (created
 * automatically on first save — no SQL migration required). Reads fall back
 * to src/config/contact.ts when unset or unreachable, the same rule as the
 * rest of the CMS. Server-only: do not import from client components (except
 * `import type`).
 */

export const SETTINGS_BUCKET = "config";
export const CONTACT_SETTINGS_FILE = "contact.json";

export type ContactSettings = {
  /** Digits only, international format (wa.me requirement). */
  whatsappNumber: string;
  /** Pre-filled text when a visitor taps any WhatsApp button. */
  whatsappDefaultMessage: string;
  /** Phone as displayed on the site, e.g. "+92 312 0045566". */
  phoneDisplay: string;
  /** Public contact email. */
  email: string;
  /** Internal address that receives new-lead notifications. */
  adminEmail: string;
  /** Support hours copy (free text). */
  hours: string;
  /** Address / service-area line shown in the footer + contact page. */
  addressLine1: string;
};

export const contactDefaults: ContactSettings = {
  whatsappNumber: contactConfig.whatsappNumber,
  whatsappDefaultMessage: contactConfig.whatsappDefaultMessage,
  phoneDisplay: contactConfig.phoneDisplay,
  email: contactConfig.email,
  adminEmail: contactConfig.adminEmail,
  hours: contactConfig.hours,
  addressLine1: contactConfig.address.line1,
};

export const getContactSettings = cache(async (): Promise<ContactSettings> => {
  if (!hasAdminEnv()) return contactDefaults;
  try {
    const supabase = createSupabaseAdmin();
    const { data, error } = await supabase.storage
      .from(SETTINGS_BUCKET)
      .download(CONTACT_SETTINGS_FILE);
    if (error || !data) return contactDefaults;
    return { ...contactDefaults, ...JSON.parse(await data.text()) };
  } catch {
    return contactDefaults;
  }
});

/** tel: href derived from the display phone (digits with leading +). */
export function phoneHref(settings: ContactSettings): string {
  return `+${settings.phoneDisplay.replace(/\D/g, "")}`;
}
