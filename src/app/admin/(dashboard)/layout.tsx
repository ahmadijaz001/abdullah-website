import Link from "next/link";
import type { Metadata } from "next";
import {
  LayoutDashboard,
  Inbox,
  BookOpen,
  Users,
  Newspaper,
  Quote,
  Image as ImageIcon,
  Settings,
  ExternalLink,
  LogOut,
} from "lucide-react";
import { requireAdmin } from "@/lib/supabase/server";
import { signOutAdmin } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Admin — Alnahda Academy",
  robots: { index: false, follow: false },
};

const nav = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/leads", label: "Leads", icon: Inbox },
  { href: "/admin/courses", label: "Courses", icon: BookOpen },
  { href: "/admin/teachers", label: "Teachers", icon: Users },
  { href: "/admin/blog", label: "Blog", icon: Newspaper },
  { href: "/admin/testimonials", label: "Testimonials", icon: Quote },
  { href: "/admin/media", label: "Media", icon: ImageIcon },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await requireAdmin();

  return (
    <div className="flex min-h-screen bg-ivory">
      <aside className="hidden w-60 shrink-0 flex-col border-r border-border/70 bg-white md:flex">
        <div className="border-b border-border/70 px-5 py-5">
          <p className="font-display text-lg font-semibold text-emerald">Alnahda Academy</p>
          <p className="text-xs text-muted-foreground">Content management</p>
        </div>
        <nav className="flex-1 space-y-1 p-3">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-ink/80 transition hover:bg-emerald/5 hover:text-emerald"
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="space-y-2 border-t border-border/70 p-4">
          <p className="truncate text-xs text-muted-foreground" title={user.email ?? ""}>
            {user.email}
          </p>
          <div className="flex gap-2">
            <Button asChild variant="outline" size="sm" className="flex-1">
              <a href="/" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-3.5 w-3.5" /> View site
              </a>
            </Button>
            <form action={signOutAdmin}>
              <Button type="submit" variant="ghost" size="sm" title="Sign out">
                <LogOut className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
      </aside>

      <div className="flex-1">
        {/* Mobile top bar */}
        <div className="flex flex-wrap items-center gap-1 border-b border-border/70 bg-white px-3 py-2 md:hidden">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-2.5 py-1.5 text-xs font-medium text-ink/80 hover:bg-emerald/5 hover:text-emerald"
            >
              {item.label}
            </Link>
          ))}
          <form action={signOutAdmin} className="ml-auto">
            <Button type="submit" variant="ghost" size="sm">
              <LogOut className="h-4 w-4" />
            </Button>
          </form>
        </div>
        <main className="p-5 md:p-8">{children}</main>
      </div>
    </div>
  );
}
