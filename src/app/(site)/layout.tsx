import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { UrgencyBanner } from "@/components/layout/urgency-banner";
import { ExitIntentPopup } from "@/components/layout/exit-intent-popup";
import { JsonLd } from "@/components/seo/json-ld";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { getContactSettings } from "@/lib/site-settings";
import { buildWhatsappLink } from "@/lib/whatsapp";

/** Public site layout — all marketing chrome lives here (not on /admin). */
export default async function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const contact = await getContactSettings();
  return (
    <>
      {/* Skip link for keyboard users */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-emerald focus:px-4 focus:py-2 focus:text-ivory"
      >
        Skip to content
      </a>

      <JsonLd data={[organizationSchema(contact), websiteSchema()]} />

      <UrgencyBanner />
      <Header
        whatsappHref={buildWhatsappLink(contact.whatsappNumber, contact.whatsappDefaultMessage)}
      />
      <main id="main">{children}</main>
      <Footer />

      <WhatsAppButton />
      <ExitIntentPopup />
    </>
  );
}
