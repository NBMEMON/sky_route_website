import { Shield, Star, Heart, Eye } from "lucide-react"
import { createMetadata } from "@/lib/metadata"
import { PageHeader } from "@/components/layout/page-header"
import { Container } from "@/components/ui/container"
import { SectionWrapper } from "@/components/layout/section-wrapper"
import { FadeIn } from "@/components/animation/fade-in"
import { trustMetrics } from "@/data/trust-metrics"

export const metadata = createMetadata({
  title: "About SkyRoute",
  description:
    "Learn about SkyRoute, a Karachi-based visa consultancy with over 10 years of experience helping Pakistani clients achieve their visa goals.",
  path: "/about",
})

const values = [
  { icon: Shield, title: "Integrity", description: "We maintain the highest ethical standards in all our dealings and provide honest guidance to every client." },
  { icon: Star, title: "Excellence", description: "We strive for excellence in every application we handle, ensuring meticulous attention to detail." },
  { icon: Heart, title: "Client-First", description: "Your success is our priority. We tailor our services to meet your unique needs and circumstances." },
  { icon: Eye, title: "Transparency", description: "No hidden fees, no false promises. We keep you informed at every stage of the process." },
]

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About SkyRoute"
        subtitle="Your Trusted Visa Consultancy Partner Since 2014"
      />

      <SectionWrapper>
        <Container>
          <FadeIn>
            <div className="mx-auto max-w-3xl space-y-6">
              <p className="text-lg text-neutral-500 leading-relaxed">
                Founded in 2014, SkyRoute has grown from a small Karachi-based consultancy
                into one of Pakistan&apos;s most trusted visa services providers. Our team of
                experienced consultants has helped over 5,000 clients successfully navigate
                the complex visa application processes for destinations worldwide.
              </p>
              <p className="text-lg text-neutral-500 leading-relaxed">
                We understand the challenges Pakistani travelers face when applying for
                international visas. That&apos;s why we provide personalized, end-to-end
                support — from initial assessment and document preparation to application
                submission and post-visa guidance. Our deep knowledge of embassy
                requirements and proven track record sets us apart.
              </p>
            </div>
          </FadeIn>
        </Container>
      </SectionWrapper>

      <SectionWrapper background="surface">
        <Container>
          <FadeIn>
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-900 text-center mb-12">
              Our Core Values
            </h2>
          </FadeIn>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.1}>
                <div className="rounded-xl border border-neutral-100 bg-white p-6 text-center h-full">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50">
                    <item.icon className="h-6 w-6 text-sky-700" />
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-semibold text-neutral-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-neutral-500">{item.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </SectionWrapper>

      <SectionWrapper>
        <Container>
          <FadeIn>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 max-w-4xl mx-auto">
              {trustMetrics.map((metric) => (
                <div key={metric.label} className="text-center">
                  <p className="font-heading text-4xl sm:text-5xl font-semibold tracking-tight text-sky-700">
                    {metric.value}
                  </p>
                  <p className="mt-2 text-sm text-neutral-500 font-medium">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        </Container>
      </SectionWrapper>
    </>
  )
}
