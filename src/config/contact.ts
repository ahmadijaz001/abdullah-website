/**
 * Contact + WhatsApp + email configuration.
 * OWNER: edit phone/email/address here. The WhatsApp number must be in full
 * international format with NO "+", spaces, or dashes (wa.me requirement).
 */

export const contactConfig = {
  // Real WhatsApp business number, digits only (no "+", spaces or dashes).
  // +92 312 0045566 (Pakistan)
  whatsappNumber: "923120045566",

  whatsappDefaultMessage:
    "Assalamu Alaikum, I would like to learn more about Alnahda Academy courses.",

  // Public phone (matches the WhatsApp number). TODO(owner): update email below.
  phoneDisplay: "+92 312 0045566",
  phoneHref: "+923120045566",

  email: "info@alnahdaacademy.com",
  // Internal address that receives new-lead notifications (form submissions).
  adminEmail: "alnahdaacademy99@gmail.com",
  // The "from" address transactional emails are sent as.
  // Must be a verified domain in Resend. TODO(owner).
  fromEmail: "Alnahda Academy <noreply@alnahdaacademy.com>",

  // Optional physical/registered address shown in footer + LocalBusiness schema.
  address: {
    line1: "Online Academy — Serving Students Worldwide",
    city: "",
    region: "",
    postalCode: "",
    country: "Global",
  },

  // Support hours copy (free text, shown on Contact page).
  hours: "Sat–Thu, 8:00 AM – 11:00 PM (GMT)",
} as const;

/** Build a ready-to-use wa.me deep link with an optional custom message. */
export function whatsappLink(message?: string): string {
  const text = encodeURIComponent(message ?? contactConfig.whatsappDefaultMessage);
  return `https://wa.me/${contactConfig.whatsappNumber}?text=${text}`;
}
