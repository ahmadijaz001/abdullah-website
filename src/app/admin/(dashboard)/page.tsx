import Link from "next/link";
import { Inbox, BookOpen, Users, Newspaper, Quote, ArrowRight } from "lucide-react";
import { createSupabaseAdmin, hasAdminEnv } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

async function count(table: string): Promise<number | null> {
  try {
    const supabase = createSupabaseAdmin();
    const { count, error } = await supabase.from(table).select("*", { count: "exact", head: true });
    if (error) throw error;
    return count ?? 0;
  } catch {
    return null;
  }
}

async function recentLeads(): Promise<any[]> {
  try {
    const supabase = createSupabaseAdmin();
    const { data } = await supabase
      .from("leads")
      .select("id,name,email,phone,course,country,status,created_at")
      .order("created_at", { ascending: false })
      .limit(6);
    return data ?? [];
  } catch {
    return [];
  }
}

export default async function AdminDashboard() {
  const configured = hasAdminEnv();
  const [leads, courses, teachers, posts, quotes, latest] = configured
    ? await Promise.all([
        count("leads"),
        count("courses"),
        count("teachers"),
        count("blog_posts"),
        count("testimonials"),
        recentLeads(),
      ])
    : [null, null, null, null, null, []];

  const tablesMissing = configured && courses === null;

  const cards = [
    { label: "Leads", value: leads, href: "/admin/leads", icon: Inbox },
    { label: "Courses", value: courses, href: "/admin/courses", icon: BookOpen },
    { label: "Teachers", value: teachers, href: "/admin/teachers", icon: Users },
    { label: "Blog posts", value: posts, href: "/admin/blog", icon: Newspaper },
    { label: "Testimonials", value: quotes, href: "/admin/testimonials", icon: Quote },
  ];

  return (
    <div>
      <h1 className="font-display text-3xl text-ink">Dashboard</h1>

      {(!configured || tablesMissing) && (
        <div className="mt-5 rounded-xl border border-gold/40 bg-gold/5 p-5 text-sm text-ink/85">
          <p className="font-semibold text-ink">Finish setting up the CMS</p>
          <ol className="mt-2 list-decimal space-y-1 pl-5">
            {!configured && (
              <li>
                Set <code className="text-xs">SUPABASE_URL</code> and{" "}
                <code className="text-xs">SUPABASE_SERVICE_ROLE_KEY</code> in your environment.
              </li>
            )}
            <li>
              Run <code className="text-xs">supabase/cms-schema.sql</code> in the Supabase SQL
              editor (creates the content tables + media bucket).
            </li>
            <li>
              Seed the existing website content:{" "}
              <code className="text-xs">node scripts/migrate-content.mjs</code>
            </li>
          </ol>
          <p className="mt-2 text-xs text-muted-foreground">
            Until then, the public site keeps serving the built-in content from /src/data.
          </p>
        </div>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {cards.map((c) => (
          <Link
            key={c.label}
            href={c.href}
            className="group rounded-xl border border-border/70 bg-white p-5 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift"
          >
            <c.icon className="h-5 w-5 text-emerald" />
            <p className="mt-3 font-display text-3xl font-semibold text-ink">
              {c.value ?? "—"}
            </p>
            <p className="mt-0.5 flex items-center gap-1 text-sm text-muted-foreground">
              {c.label}
              <ArrowRight className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
            </p>
          </Link>
        ))}
      </div>

      <div className="mt-8">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold text-ink">Latest leads</h2>
          <Link href="/admin/leads" className="text-sm font-medium text-emerald hover:underline">
            View all
          </Link>
        </div>
        <div className="mt-3 overflow-x-auto rounded-xl border border-border/70 bg-white shadow-soft">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-border/70 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Phone</th>
                <th className="px-4 py-3">Course</th>
                <th className="px-4 py-3">Country</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {latest.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-6 text-center text-muted-foreground">
                    No leads yet.
                  </td>
                </tr>
              )}
              {latest.map((l) => (
                <tr key={l.id} className="border-b border-border/40 last:border-0">
                  <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">
                    {new Date(l.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3 font-medium text-ink">{l.name}</td>
                  <td className="px-4 py-3">{l.email}</td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <a href={`tel:${l.phone}`} className="text-emerald hover:underline">
                      {l.phone}
                    </a>
                  </td>
                  <td className="px-4 py-3">{l.course}</td>
                  <td className="px-4 py-3">{l.country}</td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-emerald/10 px-2.5 py-1 text-xs font-medium capitalize text-emerald">
                      {(l.status ?? "new").replace("_", " ")}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
