"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Check, Copy, ImagePlus, Loader2, Trash2 } from "lucide-react";
import { uploadMedia, deleteMedia } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";

export type MediaFile = {
  name: string;
  url: string;
  createdAt: string;
  size: number;
};

function formatBytes(bytes: number): string {
  if (!bytes) return "";
  const units = ["B", "KB", "MB"];
  let i = 0;
  let n = bytes;
  while (n >= 1024 && i < units.length - 1) {
    n /= 1024;
    i++;
  }
  return `${n.toFixed(i ? 1 : 0)} ${units[i]}`;
}

export function MediaGrid({ initialFiles }: { initialFiles: MediaFile[] }) {
  const router = useRouter();
  const [uploading, setUploading] = React.useState(false);
  const [busy, setBusy] = React.useState<string | null>(null);
  const [copied, setCopied] = React.useState<string | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  async function handleFiles(list: FileList | null) {
    if (!list?.length) return;
    setError(null);
    setUploading(true);
    for (const file of Array.from(list)) {
      const formData = new FormData();
      formData.append("file", file);
      const result = await uploadMedia(formData);
      if (!result.ok) {
        setError(result.error);
        break;
      }
    }
    setUploading(false);
    if (inputRef.current) inputRef.current.value = "";
    router.refresh();
  }

  async function remove(name: string) {
    if (!window.confirm(`Delete "${name}"? Pages still using it will show a broken image.`)) return;
    setBusy(name);
    const result = await deleteMedia(name);
    if (!result.ok) setError(result.error);
    setBusy(null);
    router.refresh();
  }

  async function copy(url: string) {
    await navigator.clipboard.writeText(url);
    setCopied(url);
    window.setTimeout(() => setCopied(null), 1500);
  }

  return (
    <div className="mt-6">
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />
      <Button variant="gold" disabled={uploading} onClick={() => inputRef.current?.click()}>
        {uploading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Uploading…
          </>
        ) : (
          <>
            <ImagePlus className="h-4 w-4" /> Upload images
          </>
        )}
      </Button>

      {error && (
        <p className="mt-3 rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>
      )}

      {initialFiles.length === 0 ? (
        <p className="mt-8 text-sm text-muted-foreground">No uploads yet.</p>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {initialFiles.map((f) => (
            <figure key={f.name} className="group overflow-hidden rounded-xl border border-border/70 bg-white shadow-soft">
              <div className="relative aspect-square bg-ivory">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={f.url} alt={f.name} loading="lazy" className="h-full w-full object-cover" />
              </div>
              <figcaption className="p-2.5">
                <p className="truncate text-xs font-medium text-ink" title={f.name}>
                  {f.name}
                </p>
                <p className="text-[11px] text-muted-foreground">{formatBytes(f.size)}</p>
                <div className="mt-2 flex items-center gap-1.5">
                  <Button type="button" variant="outline" size="sm" className="h-7 flex-1 text-xs" onClick={() => copy(f.url)}>
                    {copied === f.url ? (
                      <>
                        <Check className="h-3 w-3" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" /> Copy URL
                      </>
                    )}
                  </Button>
                  <button
                    type="button"
                    aria-label={`Delete ${f.name}`}
                    disabled={busy === f.name}
                    onClick={() => remove(f.name)}
                    className="rounded-md p-1.5 text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive"
                  >
                    {busy === f.name ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Trash2 className="h-3.5 w-3.5" />}
                  </button>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </div>
  );
}
