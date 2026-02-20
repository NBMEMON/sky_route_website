import { createMetadata } from "@/lib/metadata"
import { PageHeader } from "@/components/layout/page-header"
import { Container } from "@/components/ui/container"
import { SectionWrapper } from "@/components/layout/section-wrapper"

export const metadata = createMetadata({
  title: "Terms & Conditions",
  description:
    "Terms and conditions for using SkyRoute Visa Consultancy's services. Please read carefully before engaging our services.",
  path: "/terms",
})

export default function TermsPage() {
  return (
    <>
      <PageHeader title="Terms & Conditions" />

      <SectionWrapper>
        <Container>
          <div className="mx-auto max-w-3xl prose prose-neutral">
            <p className="text-body-sm text-neutral-500">Last updated: February 2026</p>

            <h2>Acceptance of Terms</h2>
            <p>
              By accessing our website or engaging our visa consultancy services, you agree
              to be bound by these Terms and Conditions. If you do not agree with any part
              of these terms, please do not use our services.
            </p>

            <h2>Services Description</h2>
            <p>
              SkyRoute Visa Consultancy provides professional guidance and assistance with
              visa applications, including but not limited to study visas, visit visas, and
              family reunion visas. Our services include initial consultation, document
              review and preparation, application filing assistance, and application
              tracking. We act as consultants and facilitators; we do not act as legal
              representatives or immigration lawyers.
            </p>

            <h2>Client Responsibilities</h2>
            <p>As a client, you are responsible for:</p>
            <ul>
              <li>Providing accurate, complete, and truthful information for your visa application</li>
              <li>Supplying all required documents in a timely manner</li>
              <li>Attending scheduled appointments, including embassy interviews</li>
              <li>Informing us promptly of any changes to your circumstances that may affect your application</li>
              <li>Reviewing all documents before submission and confirming their accuracy</li>
            </ul>

            <h2>Fees and Payment</h2>
            <p>
              Service fees are communicated clearly before the commencement of services.
              Payment terms and accepted methods will be discussed during your consultation.
              Initial consultations are provided free of charge. Service fees are
              non-refundable once the application preparation process has commenced, except
              where otherwise agreed in writing.
            </p>

            <h2>Limitation of Liability</h2>
            <p>
              SkyRoute Visa Consultancy provides professional guidance based on our
              experience and understanding of visa requirements. However, we shall not be
              held liable for:
            </p>
            <ul>
              <li>Visa application rejections by embassies, consulates, or immigration authorities</li>
              <li>Delays in processing times by government authorities</li>
              <li>Changes in immigration laws, policies, or requirements after submission</li>
              <li>Losses resulting from inaccurate information provided by the client</li>
              <li>Any indirect, incidental, or consequential damages arising from our services</li>
            </ul>

            <h2>Disclaimer</h2>
            <p>
              <strong>
                SkyRoute Visa Consultancy does not guarantee the approval of any visa
                application.
              </strong>{" "}
              The final decision on visa applications rests solely with the respective
              embassies, consulates, and immigration authorities. Our role is to prepare
              the strongest possible application based on available information and our
              professional expertise. Past success rates do not guarantee future outcomes.
            </p>

            <h2>Confidentiality</h2>
            <p>
              We treat all client information as confidential and will not disclose your
              personal details to third parties except as necessary for processing your
              visa application or as required by law. Please refer to our Privacy Policy
              for detailed information about data handling.
            </p>

            <h2>Governing Law</h2>
            <p>
              These Terms and Conditions are governed by and construed in accordance with
              the laws of Pakistan. Any disputes arising from these terms shall be subject
              to the exclusive jurisdiction of the courts of Karachi, Sindh.
            </p>

            <h2>Changes to Terms</h2>
            <p>
              SkyRoute reserves the right to modify these Terms and Conditions at any time.
              Changes will be effective immediately upon posting on our website. Continued
              use of our services after any changes constitutes acceptance of the modified
              terms.
            </p>

            <h2>Contact Information</h2>
            <p>
              For questions about these Terms and Conditions, please contact us at:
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
