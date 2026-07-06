import { createSupabaseAdmin, hasAdminEnv } from "@/lib/supabase/server";
import { MediaGrid, type MediaFile } from "@/components/admin/media-grid";

export const dynamic = "force-dynamic";

export default async function AdminMediaPage() {
  let files: MediaFile[] = [];
  let loadError: string | null = null;

  if (hasAdminEnv()) {
    const supabase = createSupabaseAdmin();
    const { data, error } = await supabase.storage.from("media").list("", {
      limit: 500,
      sortBy: { column: "created_at", order: "desc" },
    });
    if (error) {
      loadError = `${error.message} — make sure the "media" bucket exists (run supabase/cms-schema.sql).`;
    } else {
      files = (data ?? [])
        .filter((f) => f.name !== ".emptyFolderPlaceholder")
        .map((f) => ({
          name: f.name,
          url: supabase.storage.from("media").getPublicUrl(f.name).data.publicUrl,
          createdAt: f.created_at ?? "",
          size: (f.metadata?.size as number) ?? 0,
        }));
    }
  } else {
    loadError = "Supabase is not configured.";
  }

  return (
    <div>
      <h1 className="font-display text-3xl text-ink">Media library</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Images uploaded to the Supabase &ldquo;media&rdquo; bucket. Copy a URL to use it anywhere on
        the site.
      </p>
      {loadError ? (
        <p className="mt-6 rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">{loadError}</p>
      ) : (
        <MediaGrid initialFiles={files} />
      )}
    </div>
  );
}
