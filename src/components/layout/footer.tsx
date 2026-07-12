import Link from "next/link";
import { Mail, Phone, MessageCircle } from "lucide-react";
import { footerNav } from "@/config/nav";
import { siteConfig } from "@/config/site";
import { getContactSettings, phoneHref } from "@/lib/site-settings";
import { buildWhatsappLink } from "@/lib/whatsapp";
import { KhatamMark } from "@/components/brand/khatam";
import { NewsletterForm } from "@/components/forms/newsletter-form";

export async function Footer() {
  const contact = await getContactSettings();
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy text-ivory/80">
      {/* Gold hairline at the very top of the footer */}
      <div className="hairline-gold" />
      <div className="container py-14">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand + newsletter */}
          <div className="lg:col-span-4">
            <Link href="/" className="flex items-center gap-2.5" aria-label="Alnahda Academy home">
              <KhatamMark className="h-7 w-7" color="#D4AF37" />
              <span className="font-display text-2xl font-semibold tracking-tight text-ivory">
                Alnahda Academy
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory/70">
              {siteConfig.tagline}. One-on-one Quran and Islamic studies with certified
              male and female teachers, for students worldwide.
            </p>

            <div className="mt-6">
              <p className="text-sm font-semibold text-ivory">Stay connected</p>
              <p className="mb-3 text-xs text-ivory/60">
                Occasional learning tips and updates. No spam, in shaa Allah.
              </p>
              <NewsletterForm />
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {footerNav.map((col) => (
              <div key={col.title}>
                <h3 className="font-display text-base font-semibold text-ivory">
                  {col.title}
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {col.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-sm text-ivory/70 transition-colors hover:text-gold"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Contact row */}
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center gap-2 text-ivory/70 hover:text-gold"
          >
            <Mail className="h-4 w-4 text-gold" /> {contact.email}
          </a>
          <a
            href={`tel:${phoneHref(contact)}`}
            className="inline-flex items-center gap-2 text-ivory/70 hover:text-gold"
          >
            <Phone className="h-4 w-4 text-gold" /> {contact.phoneDisplay}
          </a>
          <a
            href={buildWhatsappLink(contact.whatsappNumber, contact.whatsappDefaultMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-ivory/70 hover:text-gold"
          >
            <MessageCircle className="h-4 w-4 text-gold" /> WhatsApp
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container flex flex-col items-center justify-between gap-3 py-5 text-xs text-ivory/60 sm:flex-row">
          <p>
            © {year} {siteConfig.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-gold">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-gold">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
