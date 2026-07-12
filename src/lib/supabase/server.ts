import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";

/**
 * Supabase server helpers.
 * ───────────────────────────────────────────────────────────────────────────
 * - createSupabaseServer(): cookie-aware client used to read the admin's auth
 *   session (needs NEXT_PUBLIC_SUPABASE_URL + NEXT_PUBLIC_SUPABASE_ANON_KEY).
 * - createSupabaseAdmin(): service-role client for all reads/writes performed
 *   by the CMS (bypasses RLS — server only, never import from client code).
 * - requireAdmin(): guard used by every admin page and server action.
 */

export function supabaseUrl(): string | undefined {
  return process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
}

export function hasAuthEnv(): boolean {
  return Boolean(supabaseUrl() && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
}

export function hasAdminEnv(): boolean {
  return Boolean(supabaseUrl() && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

export async function createSupabaseServer() {
  const cookieStore = await cookies();
  return createServerClient(
    supabaseUrl()!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // Called from a Server Component — middleware refreshes sessions.
          }
        },
      },
    }
  );
}

export function createSupabaseAdmin() {
  return createClient(supabaseUrl()!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

/**
 * Redirects to /admin/login unless a signed-in Supabase user exists.
 * Uses getClaims() (local JWT verification) instead of getUser() — the
 * middleware already does the authoritative server-side check on every
 * /admin request, so this avoids a second network round-trip per page.
 */
export async function requireAdmin() {
  if (!hasAuthEnv()) redirect("/admin/login");
  const supabase = await createSupabaseServer();
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;
  if (!claims) redirect("/admin/login");
  return { id: claims.sub, email: (claims.email as string | undefined) ?? "" };
}

/** Non-redirecting guard for server actions: throws instead. */
export async function assertAdmin() {
  if (!hasAuthEnv()) throw new Error("Supabase auth is not configured.");
  const supabase = await createSupabaseServer();
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;
  if (!claims) throw new Error("Not authorized.");
  return { id: claims.sub, email: (claims.email as string | undefined) ?? "" };
}
