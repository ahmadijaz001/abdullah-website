import type { Lead } from "@/lib/lead-schema";
import { siteConfig } from "@/config/site";

/**
 * Editable transactional email templates.
 * OWNER: copy below is plain HTML/string — adjust wording freely. Inline styles
 * are used because many email clients strip <style> blocks.
 */

const wrap = (title: string, body: string) => `
<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head>
<body style="margin:0;background:#F8F6F0;font-family:'Segoe UI',Arial,sans-serif;color:#0A1B12;">
  <div style="max-width:560px;margin:0 auto;padding:28px 20px;">
    <div style="text-align:center;padding:8px 0 18px;">
      <span style="font-size:20px;font-weight:700;letter-spacing:.04em;color:#0F5132;">Alnahda Academy</span>
      <div style="height:2px;width:48px;background:#D4AF37;margin:10px auto 0;"></div>
    </div>
    <div style="background:#fff;border:1px solid #ece8dd;border-radius:16px;padding:28px;">
      <h1 style="font-size:20px;margin:0 0 14px;color:#0A3D26;">${title}</h1>
      ${body}
    </div>
    <p style="text-align:center;color:#7a857f;font-size:12px;margin:18px 0 0;">
      ${siteConfig.legalName} · ${siteConfig.url}
    </p>
  </div>
</body></html>`;

const row = (k: string, v: string) =>
  v
    ? `<tr><td style="padding:6px 0;color:#5a655f;width:130px;vertical-align:top;">${k}</td><td style="padding:6px 0;font-weight:600;">${v}</td></tr>`
    : "";

/** (a) Notification sent to the academy admin when a new lead arrives. */
export function adminLeadEmail(lead: Lead) {
  const body = `
    <p style="margin:0 0 16px;color:#5a655f;">A new trial-class enquiry just came in:</p>
    <table style="width:100%;border-collapse:collapse;font-size:14px;">
      ${row("Name", lead.name)}
      ${row("Email", lead.email)}
      ${row("Phone", lead.phone)}
      ${row("Country", lead.country)}
      ${row("Age group", lead.ageGroup)}
      ${row("Course", lead.course)}
      ${row("Source", lead.source)}
      ${row("Message", lead.message ?? "")}
      ${row("Received", new Date(lead.createdAt).toUTCString())}
    </table>
    <p style="margin:18px 0 0;font-size:13px;color:#5a655f;">Reply fast — speed-to-lead drives trial bookings.</p>`;
  return {
    subject: `New trial lead: ${lead.name} — ${lead.course}`,
    html: wrap("New trial-class lead", body),
  };
}

/** (b) Confirmation sent to the student/parent after they submit. */
export function studentConfirmationEmail(lead: Lead) {
  const body = `
    <p style="margin:0 0 14px;">Assalamu Alaikum ${lead.name.split(" ")[0]},</p>
    <p style="margin:0 0 14px;color:#3a463f;line-height:1.6;">
      Jazak Allah Khair for your interest in <strong>${lead.course}</strong> at Alnahda Academy.
      We've received your request and a member of our team will contact you shortly to
      arrange your <strong>3 free trial classes</strong> at a time that suits you.
    </p>
    <p style="margin:0 0 20px;color:#3a463f;line-height:1.6;">
      No payment is needed to begin. If the trial isn't the right fit, you pay nothing.
    </p>
    <a href="${siteConfig.url}/courses" style="display:inline-block;background:#0F5132;color:#F8F6F0;text-decoration:none;padding:12px 22px;border-radius:999px;font-weight:600;">Explore our courses</a>`;
  return {
    subject: "We received your request — Alnahda Academy",
    html: wrap("Your free trial is on its way", body),
  };
}

/** (c) Trial-booking confirmation (used once a slot is agreed). */
export function trialBookingEmail(lead: Lead, details?: { date?: string; teacher?: string }) {
  const body = `
    <p style="margin:0 0 14px;">Assalamu Alaikum ${lead.name.split(" ")[0]},</p>
    <p style="margin:0 0 14px;color:#3a463f;line-height:1.6;">
      Your free trial class for <strong>${lead.course}</strong> is confirmed.
    </p>
    <table style="width:100%;border-collapse:collapse;font-size:14px;">
      ${row("Course", lead.course)}
      ${row("Date & time", details?.date ?? "To be confirmed by your coordinator")}
      ${row("Teacher", details?.teacher ?? "To be assigned")}
    </table>
    <p style="margin:18px 0 0;color:#3a463f;line-height:1.6;">
      You'll receive the class link before your session. We look forward to meeting you, in shaa Allah.
    </p>`;
  return {
    subject: "Your free trial class is confirmed — Alnahda Academy",
    html: wrap("Trial class confirmed", body),
  };
}
