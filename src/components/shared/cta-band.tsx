import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Khatam } from "@/components/brand/khatam";
import { TrustBadges } from "@/components/shared/trust-badges";
import { getContactSettings } from "@/lib/site-settings";
import { buildWhatsappLink } from "@/lib/whatsapp";
import { pricingPolicy } from "@/config/pricing";

/** Final call-to-action band — reused across pages. */
export async function CtaBand({
  title = "Start with 3 free trial classes",
  subtitle = "Meet a certified teacher, experience a one-on-one class, and see the Alnahda Academy difference. No payment, no pressure.",
}: {
  title?: string;
  subtitle?: string;
}) {
  const contact = await getContactSettings();
  return (
    <section className="relative overflow-hidden bg-emerald-gradient">
      <Khatam opacity={0.12} scale={96} animated />
      <div className="container relative py-16 text-center md:py-20">
        <h2 className="mx-auto max-w-2xl text-display-md text-ivory">{title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-pretty text-lg text-ivory/85">
          {subtitle}
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button asChild variant="gold" size="lg">
            <Link href="/free-trial">Book Your Free Trial</Link>
          </Button>
          <Button asChild variant="whatsapp" size="lg">
            <a
              href={buildWhatsappLink(contact.whatsappNumber, contact.whatsappDefaultMessage)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp Us
            </a>
          </Button>
        </div>
        <p className="mt-4 text-sm text-ivory/70">{pricingPolicy.guarantee}</p>
        <TrustBadges variant="dark" className="mt-8" />
      </div>
    </section>
  );
}
