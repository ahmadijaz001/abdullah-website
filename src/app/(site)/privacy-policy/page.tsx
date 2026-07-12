import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/page-hero";
import { Section } from "@/components/ui/section";
import { LegalContent } from "@/components/shared/legal-content";
import { siteConfig } from "@/config/site";
import { getContactSettings } from "@/lib/site-settings";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How Alnahda Academy collects, uses and protects your personal information when you use our website and online classes.",
  path: "/privacy-policy",
});

// TODO(owner): This is a reasonable starting template. Have it reviewed by a
// qualified legal professional for your jurisdiction (GDPR/UK GDPR, CCPA, etc.)
// before launch.
const lastUpdated = "TODO: set date";

export const revalidate = 300;

export default async function PrivacyPolicyPage() {
  const contactConfig = await getContactSettings();
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        lead={`How we handle your data at ${siteConfig.legalName}.`}
        breadcrumbs={[{ name: "Privacy Policy", path: "/privacy-policy" }]}
      />

      <Section>
        <LegalContent>
          <p className="text-sm text-muted-foreground">Last updated: {lastUpdated}</p>
          <p>
            This Privacy Policy explains how {siteConfig.legalName} (&ldquo;Alnahda Academy&rdquo;,
            &ldquo;we&rdquo;, &ldquo;us&rdquo;) collects, uses, and safeguards your personal
            information when you visit {siteConfig.url} or enrol in our classes. By using our
            website, you agree to the practices described here.
          </p>

          <h2>1. Information we collect</h2>
          <p>When you submit a form (free trial, registration, or contact), we may collect:</p>
          <ul>
            <li>Your name, email address and phone number;</li>
            <li>Your country, age group and the course you&apos;re interested in;</li>
            <li>Any message or preferences you choose to share;</li>
            <li>Basic technical data (such as device and browser information) via standard analytics.</li>
          </ul>

          <h2>2. How we use your information</h2>
          <ul>
            <li>To arrange and deliver your trial classes and lessons;</li>
            <li>To match you with a suitable teacher and schedule sessions;</li>
            <li>To respond to your enquiries and provide customer support;</li>
            <li>To send service-related communications and, where you consent, occasional updates;</li>
            <li>To improve our website, courses and services.</li>
          </ul>

          <h2>3. Legal basis for processing</h2>
          <p>
            Where applicable (e.g. under the GDPR/UK GDPR), we process your data on the basis of
            your consent, our legitimate interests in operating the academy, and to take steps at
            your request before entering into a contract.
          </p>

          <h2>4. Sharing your information</h2>
          <p>
            We do not sell your personal information. We may share it with trusted service providers
            who help us operate (for example, email delivery and database hosting), bound by
            appropriate confidentiality and data-protection obligations.
          </p>

          <h2>5. Data retention</h2>
          <p>
            We keep your information only as long as necessary for the purposes described, or as
            required by law, after which it is securely deleted.
          </p>

          <h2>6. Your rights</h2>
          <p>
            Depending on your location, you may have the right to access, correct, delete, or
            restrict the use of your personal data, and to withdraw consent. To exercise these
            rights, contact us at{" "}
            <a href={`mailto:${contactConfig.email}`}>{contactConfig.email}</a>.
          </p>

          <h2>7. Children&apos;s privacy</h2>
          <p>
            Many of our students are children. Enrolment and form submissions for a minor should be
            made by a parent or guardian, who is responsible for the information provided.
          </p>

          <h2>8. Cookies &amp; analytics</h2>
          <p>
            We may use essential cookies and privacy-respecting analytics to understand how the site
            is used. You can control cookies through your browser settings.
          </p>

          <h2>9. Changes to this policy</h2>
          <p>
            We may update this policy from time to time. The &ldquo;last updated&rdquo; date above
            reflects the latest revision.
          </p>

          <h2>10. Contact</h2>
          <p>
            Questions about this policy? Email{" "}
            <a href={`mailto:${contactConfig.email}`}>{contactConfig.email}</a>.
          </p>

          <p className="mt-8 text-xs text-muted-foreground">
            Disclaimer: This template is provided for setup convenience and is not legal advice.
            Please have it reviewed by a qualified professional for your jurisdiction.
          </p>
        </LegalContent>
      </Section>
    </>
  );
}
