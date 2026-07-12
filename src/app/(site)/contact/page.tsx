import { Mail, Phone, MessageCircle, Clock, Globe2 } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/page-hero";
import { Section } from "@/components/ui/section";
import { LeadForm } from "@/components/forms/lead-form";
import { Button } from "@/components/ui/button";
import { getContactSettings, phoneHref } from "@/lib/site-settings";
import { buildWhatsappLink } from "@/lib/whatsapp";
import { getCourseOptionList } from "@/lib/cms";

export const metadata = buildMetadata({
  title: "Contact Us",
  description:
    "Get in touch with Alnahda Academy. Message us on WhatsApp, email us, or send an enquiry and our team will help you find the right course and teacher. We reply within 24 hours.",
  path: "/contact",
  keywords: ["contact online Quran academy", "Quran classes enquiry", "Alnahda Academy contact"],
});

export const revalidate = 300;

export default async function ContactPage() {
  const [courseOptions, contact] = await Promise.all([
    getCourseOptionList(),
    getContactSettings(),
  ]);
  const whatsapp = buildWhatsappLink(contact.whatsappNumber, contact.whatsappDefaultMessage);
  const items = [
    {
      icon: MessageCircle,
      label: "WhatsApp (fastest)",
      value: contact.phoneDisplay,
      href: whatsapp,
      external: true,
    },
    {
      icon: Mail,
      label: "Email",
      value: contact.email,
      href: `mailto:${contact.email}`,
    },
    {
      icon: Phone,
      label: "Phone",
      value: contact.phoneDisplay,
      href: `tel:${phoneHref(contact)}`,
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="We'd love to hear from you"
        lead="Have a question about courses, teachers or scheduling? Reach out any way you like — our team typically replies within 24 hours, in shaa Allah."
        breadcrumbs={[{ name: "Contact", path: "/contact" }]}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_460px]">
          {/* Contact details */}
          <div className="max-w-md">
            <h2 className="font-display text-display-md text-ink">Get in touch</h2>
            <p className="mt-3 text-[16px] leading-relaxed text-muted-foreground">
              For the quickest response, message us on WhatsApp. Prefer email or a form? We&apos;re
              happy either way.
            </p>

            <div className="mt-8 space-y-4">
              {items.map((it) => (
                <a
                  key={it.label}
                  href={it.href}
                  target={it.external ? "_blank" : undefined}
                  rel={it.external ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-4 rounded-2xl border border-border/70 bg-card p-4 shadow-soft transition hover:border-gold/50"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald/10">
                    <it.icon className="h-5 w-5 text-emerald" />
                  </span>
                  <span>
                    <span className="block text-xs text-muted-foreground">{it.label}</span>
                    <span className="block font-semibold text-ink">{it.value}</span>
                  </span>
                </a>
              ))}
            </div>

            <div className="mt-6 space-y-2.5 text-sm text-muted-foreground">
              <p className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4 text-gold" /> {contact.hours}
              </p>
              <p className="inline-flex items-center gap-2">
                <Globe2 className="h-4 w-4 text-gold" /> {contact.addressLine1}
              </p>
            </div>

            <Button asChild variant="whatsapp" className="mt-6">
              <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
              </a>
            </Button>
          </div>

          {/* Enquiry form */}
          <aside>
            <LeadForm
              source="contact"
              courseOptions={courseOptions}
              title="Send us a message"
              subtitle="Tell us how we can help and we'll get back to you shortly."
            />
          </aside>
        </div>
      </Section>
    </>
  );
}
