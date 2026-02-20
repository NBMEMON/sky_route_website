import { VisaService } from "@/types"

export const services: VisaService[] = [
  {
    slug: "study-visa",
    title: "Study Visa",
    shortDescription:
      "Pursue your academic dreams abroad with expert guidance through the study visa application process.",
    heroSubtitle:
      "Get expert assistance with university admissions, documentation, and visa applications for top study destinations worldwide.",
    overview: [
      "Studying abroad opens doors to world-class education, global career opportunities, and personal growth. SkyRoute provides comprehensive support for Pakistani students seeking to pursue their academic goals in top destinations including the UK, USA, Canada, Australia, and Germany.",
      "Our experienced consultants guide you through every step — from selecting the right university and program to preparing your visa application and documentation. We have helped hundreds of students successfully secure their study visas and embark on their educational journeys.",
    ],
    eligibility: [
      "Valid passport with at least 6 months remaining validity",
      "Acceptance letter from a recognized educational institution",
      "Proof of English language proficiency (IELTS, TOEFL, or PTE)",
      "Sufficient financial resources to cover tuition and living expenses",
      "Academic transcripts and certificates from previous education",
      "No criminal record or immigration violations",
      "Medical fitness certificate (where required)",
    ],
    documents: [
      "Original passport and copies of all pages",
      "University offer/acceptance letter",
      "IELTS/TOEFL/PTE score report",
      "Bank statements (last 6 months) showing sufficient funds",
      "Sponsor letter and sponsor's financial documents (if applicable)",
      "Academic transcripts and degree certificates (attested)",
      "Statement of Purpose (SOP)",
      "Passport-sized photographs (as per country requirements)",
      "Medical examination reports",
      "Police clearance certificate",
    ],
    process: [
      {
        step: 1,
        title: "Initial Assessment",
        description:
          "We evaluate your academic background, test scores, and preferences to recommend the best universities and programs.",
        icon: "ClipboardCheck",
      },
      {
        step: 2,
        title: "University Application",
        description:
          "We prepare and submit your university applications, including SOP review and document compilation.",
        icon: "GraduationCap",
      },
      {
        step: 3,
        title: "Visa Documentation",
        description:
          "Once accepted, we prepare your complete visa application package with all required documentation.",
        icon: "FileText",
      },
      {
        step: 4,
        title: "Visa Submission & Follow-up",
        description:
          "We submit your application to the embassy and track its progress until you receive your visa.",
        icon: "Send",
      },
    ],
    ctaText: "Start Your Study Abroad Journey",
  },
  {
    slug: "visit-visa",
    title: "Visit Visa",
    shortDescription:
      "Travel confidently with professional visit visa assistance for tourism, business, and family visits.",
    heroSubtitle:
      "Whether you are visiting family, attending a business meeting, or exploring a new country, we make the visa process seamless.",
    overview: [
      "Planning a trip abroad requires careful preparation, especially when it comes to visa applications. SkyRoute simplifies the visit visa process for Pakistani travelers heading to the UK, Schengen countries, USA, Canada, Australia, Turkey, UAE, and other popular destinations.",
      "Our team understands the specific requirements of each country's visa system and provides personalized guidance to maximize your chances of approval. From document preparation to interview coaching, we handle every detail so you can focus on planning your trip.",
    ],
    eligibility: [
      "Valid passport with at least 6 months remaining validity",
      "Clear travel purpose (tourism, business, family visit, or medical)",
      "Proof of sufficient financial means for the trip",
      "Travel itinerary including accommodation and return flight bookings",
      "No previous visa refusals or immigration violations (or proper explanation if applicable)",
      "Valid travel insurance (where required)",
    ],
    documents: [
      "Original passport with blank visa pages",
      "Completed visa application form",
      "Passport-sized photographs (as per country specifications)",
      "Bank statements (last 3–6 months)",
      "Employment letter or business registration documents",
      "Invitation letter from host (if visiting family or business)",
      "Hotel reservations and travel itinerary",
      "Return flight booking",
      "Travel insurance policy",
      "Cover letter explaining purpose and duration of visit",
    ],
    process: [
      {
        step: 1,
        title: "Consultation",
        description:
          "We discuss your travel plans, destination requirements, and assess your eligibility for the visit visa.",
        icon: "MessageSquare",
      },
      {
        step: 2,
        title: "Document Preparation",
        description:
          "We compile and review all required documents, ensuring they meet the embassy's exact specifications.",
        icon: "FolderOpen",
      },
      {
        step: 3,
        title: "Application Filing",
        description:
          "We prepare your visa application, book your appointment, and guide you through the submission process.",
        icon: "FileSignature",
      },
      {
        step: 4,
        title: "Tracking & Approval",
        description:
          "We monitor your application status and keep you informed until your visa is approved and passport returned.",
        icon: "CheckCircle",
      },
    ],
    ctaText: "Apply for Your Visit Visa Today",
  },
  {
    slug: "family-reunion",
    title: "Family Reunion Visa",
    shortDescription:
      "Reunite with your loved ones abroad through our specialized family reunion visa services.",
    heroSubtitle:
      "We help Pakistani families navigate the complex family reunion visa process to join their loved ones living abroad.",
    overview: [
      "Being separated from family members living abroad can be challenging. SkyRoute specializes in family reunion visa applications, helping Pakistani citizens join their spouses, parents, children, or other close relatives in countries including Germany, UK, Canada, Australia, and other European nations.",
      "Family reunion visa processes vary significantly by country and relationship type. Our consultants have deep expertise in the specific requirements, timelines, and documentation needed for each destination. We provide end-to-end support to make the reunification process as smooth as possible.",
    ],
    eligibility: [
      "Valid passport with sufficient remaining validity",
      "Proof of relationship with the sponsor (marriage certificate, birth certificate, etc.)",
      "Sponsor must have legal residence status in the destination country",
      "Sponsor must meet minimum income requirements (varies by country)",
      "Language proficiency certificate (required for some countries, e.g., Germany A1 level)",
      "No criminal record for both applicant and sponsor",
      "Valid health insurance coverage",
    ],
    documents: [
      "Original passport and copies",
      "Marriage certificate or birth certificate (attested and translated)",
      "Sponsor's residence permit or citizenship proof",
      "Sponsor's employment contract and salary slips",
      "Sponsor's bank statements (last 6 months)",
      "Proof of accommodation in the destination country",
      "Language proficiency certificate (where applicable)",
      "Health insurance documents",
      "Passport-sized photographs",
      "Police clearance certificate",
      "Affidavit of support from sponsor",
    ],
    process: [
      {
        step: 1,
        title: "Eligibility Review",
        description:
          "We assess both the applicant's and sponsor's eligibility based on the destination country's family reunion policies.",
        icon: "Users",
      },
      {
        step: 2,
        title: "Documentation",
        description:
          "We prepare, translate, and attest all required documents for both the applicant and the sponsor abroad.",
        icon: "FileStack",
      },
      {
        step: 3,
        title: "Application & Appointment",
        description:
          "We complete the visa application, book the embassy appointment, and prepare you for any interviews.",
        icon: "CalendarCheck",
      },
      {
        step: 4,
        title: "Reunification",
        description:
          "We track the application through to approval and assist with pre-departure preparations.",
        icon: "Heart",
      },
    ],
    ctaText: "Begin Your Family Reunion Process",
  },
]

export function getServiceBySlug(slug: string): VisaService | undefined {
  return services.find((s) => s.slug === slug)
}
