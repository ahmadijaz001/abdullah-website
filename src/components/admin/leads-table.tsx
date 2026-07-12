"use client";

import * as React from "react";
import { Download, Loader2, Search, Trash2 } from "lucide-react";
import { updateLead, deleteLead } from "@/app/admin/actions";
import { adminSelectClass } from "@/components/admin/fields";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

export type LeadRow = {
  id: string;
  name: string;
  email: string;
  phone: string;
  country: string;
  age_group: string;
  course: string;
  message: string | null;
  source: string;
  status?: string;
  notes?: string;
  created_at: string;
};

const STATUSES = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "trial_booked", label: "Trial booked" },
  { value: "enrolled", label: "Enrolled" },
  { value: "closed", label: "Closed" },
];

const statusColor: Record<string, string> = {
  new: "bg-gold/15 text-ink",
  contacted: "bg-navy/10 text-navy",
  trial_booked: "bg-emerald/10 text-emerald",
  enrolled: "bg-emerald text-ivory",
  closed: "bg-muted text-muted-foreground",
};

function toCsv(rows: LeadRow[]): string {
  const headers = ["Date", "Name", "Email", "Phone", "Country", "Age group", "Course", "Source", "Status", "Message", "Notes"];
  const escape = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const lines = rows.map((l) =>
    [
      new Date(l.created_at).toISOString(),
      l.name, l.email, l.phone, l.country, l.age_group, l.course, l.source,
      l.status ?? "new", l.message ?? "", l.notes ?? "",
    ].map(escape).join(",")
  );
  return [headers.join(","), ...lines].join("\n");
}

export function LeadsTable({ initialLeads }: { initialLeads: LeadRow[] }) {
  const [leads, setLeads] = React.useState(initialLeads);
  const [query, setQuery] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState("all");
  const [courseFilter, setCourseFilter] = React.useState("all");
  const [openId, setOpenId] = React.useState<string | null>(null);
  const [busyId, setBusyId] = React.useState<string | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const courses = React.useMemo(
    () => Array.from(new Set(initialLeads.map((l) => l.course))).sort(),
    [initialLeads]
  );

  const filtered = leads.filter((l) => {
    if (statusFilter !== "all" && (l.status ?? "new") !== statusFilter) return false;
    if (courseFilter !== "all" && l.course !== courseFilter) return false;
    if (query) {
      const q = query.toLowerCase();
      if (![l.name, l.email, l.phone, l.country, l.course].some((v) => v?.toLowerCase().includes(q)))
        return false;
    }
    return true;
  });

  async function patch(lead: LeadRow, changes: Partial<Pick<LeadRow, "status" | "notes">>) {
    setError(null);
    setBusyId(lead.id);
    const next = { ...lead, ...changes };
    const result = await updateLead({
      id: lead.id,
      status: next.status ?? "new",
      notes: next.notes ?? "",
    });
    if (result.ok) {
      setLeads((prev) => prev.map((l) => (l.id === lead.id ? next : l)));
    } else {
      setError(result.error);
    }
    setBusyId(null);
  }

  async function remove(id: string) {
    if (!window.confirm("Delete this lead permanently?")) return;
    setBusyId(id);
    const result = await deleteLead(id);
    if (result.ok) setLeads((prev) => prev.filter((l) => l.id !== id));
    else setError(result.error);
    setBusyId(null);
  }

  function exportCsv() {
    const blob = new Blob([toCsv(filtered)], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="mt-6">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search name, email, phone…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="h-10 w-64 pl-9"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className={cn(adminSelectClass, "h-10 w-auto")}
        >
          <option value="all">All statuses</option>
          {STATUSES.map((s) => (
            <option key={s.value} value={s.value}>{s.label}</option>
          ))}
        </select>
        <select
          value={courseFilter}
          onChange={(e) => setCourseFilter(e.target.value)}
          className={cn(adminSelectClass, "h-10 w-auto max-w-56")}
        >
          <option value="all">All courses</option>
          {courses.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <span className="text-sm text-muted-foreground">{filtered.length} of {leads.length}</span>
        <Button variant="outline" size="sm" onClick={exportCsv} className="ml-auto">
          <Download className="h-4 w-4" /> Export CSV
        </Button>
      </div>

      {error && (
        <p className="mt-3 rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>
      )}

      {/* Table */}
      <div className="mt-4 overflow-x-auto rounded-xl border border-border/70 bg-white shadow-soft">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="border-b border-border/70 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Contact</th>
              <th className="px-4 py-3">Country</th>
              <th className="px-4 py-3">Course</th>
              <th className="px-4 py-3">Source</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr>
                <td colSpan={8} className="px-4 py-8 text-center text-muted-foreground">
                  No leads match.
                </td>
              </tr>
            )}
            {filtered.map((l) => (
              <React.Fragment key={l.id}>
                <tr
                  className="cursor-pointer border-b border-border/40 align-top transition hover:bg-ivory/60"
                  onClick={() => setOpenId(openId === l.id ? null : l.id)}
                >
                  <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">
                    {new Date(l.created_at).toLocaleDateString()}
                    <span className="block text-xs">
                      {new Date(l.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-medium text-ink">
                    {l.name}
                    <span className="block text-xs font-normal text-muted-foreground">{l.age_group}</span>
                  </td>
                  <td className="px-4 py-3">
                    <a href={`mailto:${l.email}`} className="block text-emerald hover:underline" onClick={(e) => e.stopPropagation()}>
                      {l.email}
                    </a>
                    <a href={`tel:${l.phone}`} className="mt-0.5 block font-medium text-ink hover:underline" onClick={(e) => e.stopPropagation()}>
                      {l.phone || "—"}
                    </a>
                  </td>
                  <td className="px-4 py-3">{l.country}</td>
                  <td className="px-4 py-3">{l.course}</td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{l.source}</td>
                  <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                    <select
                      value={l.status ?? "new"}
                      disabled={busyId === l.id}
                      onChange={(e) => patch(l, { status: e.target.value })}
                      className={cn(
                        "rounded-full border-0 px-2.5 py-1.5 text-xs font-medium capitalize outline-none ring-1 ring-inset ring-border/60",
                        statusColor[l.status ?? "new"]
                      )}
                    >
                      {STATUSES.map((s) => (
                        <option key={s.value} value={s.value}>{s.label}</option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                    {busyId === l.id ? (
                      <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                    ) : (
                      <button
                        aria-label="Delete lead"
                        onClick={() => remove(l.id)}
                        className="text-muted-foreground transition hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </td>
                </tr>
                {openId === l.id && (
                  <tr className="border-b border-border/40 bg-ivory/50">
                    <td colSpan={8} className="px-4 py-4">
                      <div className="grid gap-4 md:grid-cols-2">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                            Message from lead
                          </p>
                          <p className="mt-1 whitespace-pre-wrap text-sm text-ink/80">
                            {l.message || "—"}
                          </p>
                        </div>
                        <NotesEditor
                          notes={l.notes ?? ""}
                          saving={busyId === l.id}
                          onSave={(notes) => patch(l, { notes })}
                        />
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function NotesEditor({
  notes,
  saving,
  onSave,
}: {
  notes: string;
  saving: boolean;
  onSave: (notes: string) => void;
}) {
  const [value, setValue] = React.useState(notes);
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        Internal notes
      </p>
      <Textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        rows={3}
        placeholder="e.g. Called on Monday, prefers evening classes…"
        className="mt-1 bg-white"
      />
      <Button
        size="sm"
        variant="outline"
        className="mt-2"
        disabled={saving || value === notes}
        onClick={() => onSave(value)}
      >
        {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : "Save notes"}
      </Button>
    </div>
  );
}
