import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/page-hero";
import { Section } from "@/components/ui/section";
import { LegalContent } from "@/components/shared/legal-content";
import { siteConfig } from "@/config/site";
import { getContactSettings } from "@/lib/site-settings";
import { pricingPolicy } from "@/config/pricing";

export const metadata = buildMetadata({
  title: "Terms & Conditions",
  description:
    "The terms and conditions governing your use of the Alnahda Academy website and enrolment in our online classes.",
  path: "/terms",
});

// TODO(owner): Reasonable starting template — have a qualified legal professional
// review and adapt it for your jurisdiction and payment processor before launch.
const lastUpdated = "TODO: set date";

export const revalidate = 300;

export default async function TermsPage() {
  const contactConfig = await getContactSettings();
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        lead={`The terms that apply when you use ${siteConfig.name}.`}
        breadcrumbs={[{ name: "Terms & Conditions", path: "/terms" }]}
      />

      <Section>
        <LegalContent>
          <p className="text-sm text-muted-foreground">Last updated: {lastUpdated}</p>
          <p>
            These Terms &amp; Conditions govern your access to and use of the {siteConfig.legalName}{" "}
            website and services. By using our website or enrolling in classes, you agree to these
            terms.
          </p>

          <h2>1. Our services</h2>
          <p>
            Alnahda Academy provides one-on-one online Quran and Islamic studies classes with certified
            teachers. Class scheduling, teacher matching and curricula are arranged with you after
            enrolment.
          </p>

          <h2>2. Free trial classes</h2>
          <p>
            New students are entitled to {pricingPolicy.freeTrialClasses} free trial classes. No
            payment is required to begin. {pricingPolicy.guarantee}
          </p>

          <h2>3. Fees &amp; billing</h2>
          <ul>
            <li>Plans are billed monthly in advance unless otherwise agreed;</li>
            <li>
              Prices shown on the website are starting points and are confirmed by the academy
              before enrolment;
            </li>
            <li>
              A {pricingPolicy.familyDiscountPercent}% discount applies per additional family member;
            </li>
            <li>Applicable taxes may be added depending on your location.</li>
          </ul>

          <h2>4. Rescheduling &amp; cancellations</h2>
          <p>
            We ask for reasonable notice to reschedule a class. You may cancel or change your plan
            for future billing cycles at any time by contacting us. Specific notice periods and
            make-up class policies will be shared at enrolment.
          </p>

          <h2>5. Student conduct</h2>
          <p>
            We expect a respectful learning environment. Classes are intended solely for the
            enrolled student and may not be recorded or redistributed without permission.
          </p>

          <h2>6. Intellectual property</h2>
          <p>
            All website content, course materials and branding are the property of{" "}
            {siteConfig.legalName} or its licensors and may not be copied or redistributed without
            written consent.
          </p>

          <h2>7. Limitation of liability</h2>
          <p>
            To the fullest extent permitted by law, Alnahda Academy shall not be liable for any indirect or
            consequential loss arising from the use of our website or services. Nothing in these
            terms excludes liability that cannot be excluded by law.
          </p>

          <h2>8. Privacy</h2>
          <p>
            Your use of our services is also governed by our{" "}
            <Link href="/privacy-policy">Privacy Policy</Link>.
          </p>

          <h2>9. Changes to these terms</h2>
          <p>
            We may update these terms from time to time. Continued use of our services after changes
            constitutes acceptance of the revised terms.
          </p>

          <h2>10. Contact</h2>
          <p>
            Questions about these terms? Email{" "}
            <a href={`mailto:${contactConfig.email}`}>{contactConfig.email}</a>.
          </p>

          <p className="mt-8 text-xs text-muted-foreground">
            Disclaimer: This template is provided for setup convenience and is not legal advice.
            Please have it reviewed by a qualified professional before launch.
          </p>
        </LegalContent>
      </Section>
    </>
  );
}
