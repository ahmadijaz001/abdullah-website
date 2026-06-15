import { Resend } from "resend";
import { contactConfig } from "@/config/contact";

/**
 * Email sender. Uses Resend when RESEND_API_KEY is set; otherwise logs to the
 * server console so local dev and previews never crash on a missing key.
 *
 * OWNER: add RESEND_API_KEY in your environment (Vercel → Settings → Env Vars)
 * and verify your sending domain in Resend. See README.
 */

const apiKey = process.env.RESEND_API_KEY;
const resend = apiKey ? new Resend(apiKey) : null;

type SendArgs = { to: string; subject: string; html: string };

export async function sendEmail({ to, subject, html }: SendArgs): Promise<{ ok: boolean }> {
  if (!resend) {
    // eslint-disable-next-line no-console
    console.info(`[email:dev] to=${to} subject="${subject}" (RESEND_API_KEY not set — skipped send)`);
    return { ok: true };
  }
  try {
    await resend.emails.send({
      from: contactConfig.fromEmail,
      to,
      subject,
      html,
    });
    return { ok: true };
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error("[email] send failed:", err);
    return { ok: false };
  }
}
