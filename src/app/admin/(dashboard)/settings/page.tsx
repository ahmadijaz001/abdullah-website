import { getContactSettings } from "@/lib/site-settings";
import { SettingsForm } from "@/components/admin/settings-form";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const settings = await getContactSettings();
  return (
    <div className="max-w-3xl">
      <h1 className="font-display text-3xl text-ink">Settings</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Contact details shown across the whole website — header, footer, contact page, WhatsApp
        buttons and lead notifications. Changes go live within seconds of saving.
      </p>
      <SettingsForm initial={settings} />
    </div>
  );
}
