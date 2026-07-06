"use client";

import * as React from "react";
import { ImagePlus, Loader2, X } from "lucide-react";
import { uploadMedia } from "@/app/admin/actions";
import { Field } from "@/components/admin/fields";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

/**
 * Image field for admin forms: upload to the Supabase "media" bucket or paste
 * an external URL. Shows a live preview of whatever will be saved.
 */
export function ImageUpload({
  label,
  value,
  onChange,
  hint,
  className,
}: {
  label: string;
  value: string;
  onChange: (url: string) => void;
  hint?: string;
  className?: string;
}) {
  const [uploading, setUploading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  async function handleFile(file: File | undefined) {
    if (!file) return;
    setError(null);
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const result = await uploadMedia(formData);
      if (result.ok) onChange(result.url);
      else setError(result.error);
    } catch {
      setError("Upload failed. Check that the media bucket exists (run the CMS SQL).");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <Field label={label} hint={hint ?? "Upload an image or paste a URL."} className={className}>
      <div className="flex flex-col gap-3">
        {value && (
          <div className="relative w-fit">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={value}
              alt=""
              className="h-32 w-52 rounded-lg border border-border/70 object-cover"
            />
            <button
              type="button"
              aria-label="Remove image"
              onClick={() => onChange("")}
              className="absolute -right-2 -top-2 rounded-full border border-border bg-white p-1 shadow-soft hover:bg-destructive hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={uploading}
            onClick={() => inputRef.current?.click()}
          >
            {uploading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Uploading…
              </>
            ) : (
              <>
                <ImagePlus className="h-4 w-4" /> Upload image
              </>
            )}
          </Button>
          <Input
            placeholder="…or paste an image URL"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="h-9 max-w-xs text-xs"
          />
        </div>
        {error && <p className="text-xs font-medium text-destructive">{error}</p>}
      </div>
    </Field>
  );
}
