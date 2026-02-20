import { createMetadata } from "@/lib/metadata"
import { faqItems } from "@/data/faq"
import { PageHeader } from "@/components/layout/page-header"
import { Container } from "@/components/ui/container"
import { SectionWrapper } from "@/components/layout/section-wrapper"
import { FadeIn } from "@/components/animation/fade-in"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export const metadata = createMetadata({
  title: "Frequently Asked Questions",
  description:
    "Find answers to common questions about visa applications, processing times, required documents, fees, and more at SkyRoute Visa Consultancy.",
  path: "/faq",
})

export default function FAQPage() {
  return (
    <>
      <PageHeader
        title="Frequently Asked Questions"
        subtitle="Find answers to the most common questions about our visa consultancy services."
      />

      <SectionWrapper>
        <Container>
          <FadeIn>
            <div className="mx-auto max-w-3xl">
              <Accordion type="single" collapsible className="space-y-3">
                {faqItems.map((item, index) => (
                  <AccordionItem
                    key={index}
                    value={`item-${index}`}
                    className="rounded-xl border border-neutral-100 bg-white px-6"
                  >
                    <AccordionTrigger className="text-left text-body font-heading font-medium text-neutral-900 hover:no-underline py-5">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-body text-neutral-600 pb-5 leading-relaxed">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </FadeIn>
        </Container>
      </SectionWrapper>
    </>
  )
}
