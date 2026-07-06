"use client";

import * as React from "react";
import { Loader2, Lock } from "lucide-react";
import { createSupabaseBrowser, hasBrowserAuthEnv } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function AdminLoginPage() {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);
  const configured = hasBrowserAuthEnv();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const supabase = createSupabaseBrowser();
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setError("Invalid email or password.");
        setLoading(false);
        return;
      }
      // Full navigation so the middleware picks up the fresh session cookie.
      window.location.assign("/admin");
    } catch {
      setError("Could not reach Supabase. Check your keys and connection.");
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-ivory px-4">
      <div className="w-full max-w-sm rounded-2xl border border-border/70 bg-white p-8 shadow-soft">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald/10">
          <Lock className="h-5 w-5 text-emerald" />
        </div>
        <h1 className="mt-4 text-center font-display text-2xl text-ink">Admin sign in</h1>
        <p className="mt-1 text-center text-sm text-muted-foreground">
          Alnahda Academy content management
        </p>

        {!configured ? (
          <div className="mt-6 rounded-lg border border-gold/40 bg-gold/5 p-4 text-sm text-ink/80">
            <p className="font-semibold text-ink">Setup needed</p>
            <ol className="mt-2 list-decimal space-y-1 pl-4">
              <li>
                Add <code className="text-xs">NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
                <code className="text-xs">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to{" "}
                <code className="text-xs">.env.local</code> (Supabase → Settings → API Keys →
                publishable key).
              </li>
              <li>Restart the dev server / redeploy.</li>
              <li>Create your admin user: Supabase → Authentication → Users → Add user.</li>
            </ol>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <Label htmlFor="admin-email">Email</Label>
              <Input
                id="admin-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="admin-password">Password</Label>
              <Input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1.5"
              />
            </div>
            {error && (
              <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
                {error}
              </p>
            )}
            <Button type="submit" variant="gold" className="w-full" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Signing in…
                </>
              ) : (
                "Sign in"
              )}
            </Button>
          </form>
        )}
      </div>
    </main>
  );
}
