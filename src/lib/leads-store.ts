import type { Lead } from "@/lib/lead-schema";

/**
 * Lead persistence.
 * ───────────────────────────────────────────────────────────────────────────
 * Supabase-ready: if SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY are present, leads
 * are inserted into a `leads` table (schema in /supabase/schema.sql). Otherwise
 * the lead is logged server-side so nothing is lost during early setup.
 *
 * This isolates storage so you can swap in any DB without touching the API route.
 */

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

export async function saveLead(lead: Lead): Promise<{ ok: boolean }> {
  if (SUPABASE_URL && SUPABASE_KEY) {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/leads`, {
        method: "POST",
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify({
          id: lead.id,
          name: lead.name,
          email: lead.email,
          phone: lead.phone,
          country: lead.country,
          age_group: lead.ageGroup,
          course: lead.course,
          message: lead.message ?? null,
          source: lead.source,
          created_at: lead.createdAt,
        }),
      });
      if (!res.ok) throw new Error(`Supabase insert failed: ${res.status}`);
      return { ok: true };
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error("[leads-store] supabase error:", err);
      return { ok: false };
    }
  }

  // Fallback: never drop a lead silently.
  // eslint-disable-next-line no-console
  console.info("[leads-store:dev] new lead (no DB configured):", JSON.stringify(lead));
  return { ok: true };
}
