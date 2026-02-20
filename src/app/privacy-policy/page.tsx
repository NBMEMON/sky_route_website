import { createMetadata } from "@/lib/metadata"
import { PageHeader } from "@/components/layout/page-header"
import { Container } from "@/components/ui/container"
import { SectionWrapper } from "@/components/layout/section-wrapper"

export const metadata = createMetadata({
  title: "Privacy Policy",
  description:
    "SkyRoute Visa Consultancy's privacy policy. Learn how we collect, use, and protect your personal information.",
  path: "/privacy-policy",
})

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader title="Privacy Policy" />

      <SectionWrapper>
        <Container>
          <div className="mx-auto max-w-3xl prose prose-neutral">
            <p className="text-body-sm text-neutral-500">Last updated: February 2026</p>

            <h2>Information We Collect</h2>
            <p>
              When you use our services or submit a consultation request, we collect personal
              information including your full name, email address, phone number, visa type
              of interest, country of interest, and any additional information you provide
              in your message. We also collect standard web analytics data such as your
              IP address, browser type, and pages visited.
            </p>

            <h2>How We Use Your Information</h2>
            <p>We use your personal information to:</p>
            <ul>
              <li>Process your consultation requests and provide visa consultancy services</li>
              <li>Communicate with you about your visa application and our services</li>
              <li>Send you relevant updates about immigration policies that may affect your application</li>
              <li>Improve our website and services based on usage patterns</li>
              <li>Comply with legal obligations and regulatory requirements</li>
            </ul>

            <h2>Data Storage and Security</h2>
            <p>
              Your personal data is stored securely using industry-standard encryption and
              security measures. We use Supabase, a secure cloud database provider, to store
              consultation requests. Access to your data is restricted to authorized SkyRoute
              staff members who require it to provide our services. We retain your data for
              as long as necessary to fulfill the purposes outlined in this policy or as
              required by law.
            </p>

            <h2>Third-Party Sharing</h2>
            <p>
              We do not sell, trade, or otherwise transfer your personal information to
              third parties without your consent, except in the following circumstances:
            </p>
            <ul>
              <li>With embassies and consulates as required for your visa application</li>
              <li>With trusted service providers who assist in operating our website (e.g., hosting, email services)</li>
              <li>When required by law, regulation, or legal process</li>
            </ul>

            <h2>Your Rights</h2>
            <p>You have the right to:</p>
            <ul>
              <li>Access the personal information we hold about you</li>
              <li>Request correction of inaccurate or incomplete information</li>
              <li>Request deletion of your personal data (subject to legal retention requirements)</li>
              <li>Withdraw consent for marketing communications at any time</li>
              <li>Lodge a complaint with the relevant data protection authority</li>
            </ul>

            <h2>Cookies</h2>
            <p>
              Our website uses essential cookies to ensure proper functionality. We may also
              use analytics cookies to understand how visitors interact with our site. You
              can control cookie preferences through your browser settings. Disabling cookies
              may affect some features of our website.
            </p>

            <h2>Contact for Privacy Concerns</h2>
            <p>
              If you have any questions or concerns about this privacy policy or how we
              handle your personal data, please contact us at:
            </p>
            <ul>
              <li>Email: info@skyroute.pk</li>
              <li>Phone: +92-21-3456-7890</li>
              <li>Address: Suite 401, Business Avenue, Shahrah-e-Faisal, Karachi, Pakistan</li>
            </ul>
          </div>
        </Container>
      </SectionWrapper>
    </>
  )
}
