import { createSupabaseAdmin, hasAdminEnv } from "@/lib/supabase/server";
import { LeadsTable, type LeadRow } from "@/components/admin/leads-table";

export const dynamic = "force-dynamic";

export default async function AdminLeadsPage() {
  let leads: LeadRow[] = [];
  let loadError: string | null = null;

  if (hasAdminEnv()) {
    const supabase = createSupabaseAdmin();
    const { data, error } = await supabase
      .from("leads")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(1000);
    if (error) loadError = error.message;
    leads = (data as LeadRow[]) ?? [];
  } else {
    loadError = "Supabase is not configured (SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY).";
  }

  return (
    <div>
      <h1 className="font-display text-3xl text-ink">Leads</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Every enquiry from the website&apos;s forms. Track each lead from first contact to enrolment.
      </p>
      {loadError ? (
        <p className="mt-6 rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {loadError}
        </p>
      ) : (
        <LeadsTable initialLeads={leads} />
      )}
    </div>
  );
}
