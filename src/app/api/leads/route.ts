import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { leadSchema, type Lead } from "@/lib/lead-schema";
import { saveLead } from "@/lib/leads-store";
import { sendEmail } from "@/lib/email";
import {
  adminLeadEmail,
  studentConfirmationEmail,
} from "@/lib/email-templates";
import { contactConfig, whatsappLink } from "@/config/contact";

export const runtime = "nodejs";

/**
 * POST /api/leads
 * Validate (Zod) → store lead → email admin + student → return WhatsApp follow-up.
 */
export async function POST(req: Request) {
  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Validation failed.", issues: parsed.error.flatten().fieldErrors },
      { status: 422 }
    );
  }

  const data = parsed.data;

  // Honeypot: silently accept bots without doing any work.
  if (data.company && data.company.length > 0) {
    return NextResponse.json({ ok: true, whatsapp: whatsappLink() });
  }

  const lead: Lead = {
    id: randomUUID(),
    name: data.name.trim(),
    email: data.email.trim().toLowerCase(),
    phone: data.phone.trim(),
    country: data.country,
    ageGroup: data.ageGroup,
    course: data.course,
    message: data.message?.trim() || undefined,
    source: data.source || "website",
    createdAt: new Date().toISOString(),
  };

  await saveLead(lead);

  // Fire notifications. Failures are logged but never block the user response.
  const admin = adminLeadEmail(lead);
  const student = studentConfirmationEmail(lead);
  await Promise.allSettled([
    sendEmail({ to: contactConfig.adminEmail, subject: admin.subject, html: admin.html }),
    sendEmail({ to: lead.email, subject: student.subject, html: student.html }),
  ]);

  const followUp = whatsappLink(
    `Assalamu Alaikum, this is ${lead.name}. I just requested a free trial for ${lead.course} on alnahdaacademy.com.`
  );

  return NextResponse.json({ ok: true, whatsapp: followUp });
}
