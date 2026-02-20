# Data Model: SkyRoute Visa Consultancy Website

**Branch**: `001-skyroute-visa-website` | **Date**: 2026-02-20

## Database Entities (Supabase PostgreSQL)

### consultation_requests

The only database table. Stores lead submissions from the consultation form.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | uuid | PK, default `gen_random_uuid()` | Unique request identifier |
| full_name | text | NOT NULL | Client's full name |
| email | text | NOT NULL | Client's email address |
| phone | text | NOT NULL | Client's phone number |
| visa_type | text | NOT NULL | One of: `study`, `visit`, `family-reunion` |
| country_interest | text | nullable | Destination country of interest |
| message | text | NOT NULL | Client's message / inquiry details |
| created_at | timestamptz | NOT NULL, default `now()` | Submission timestamp |

**SQL Creation**:

```sql
CREATE TABLE consultation_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  visa_type TEXT NOT NULL CHECK (visa_type IN ('study', 'visit', 'family-reunion')),
  country_interest TEXT,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Grant insert-only access to anon role (public form submissions)
GRANT INSERT ON consultation_requests TO anon;
```

**Validation Rules** (enforced via Zod schema in application code):

- `full_name`: min 2 chars, max 100 chars, trimmed
- `email`: valid email format per RFC 5322
- `phone`: min 7 chars, max 20 chars (supports international formats)
- `visa_type`: must be one of `study`, `visit`, `family-reunion`
- `country_interest`: optional, max 100 chars if provided
- `message`: min 10 chars, max 2000 chars, trimmed

## Static Data Entities (TypeScript Constants)

These entities live in `src/data/` as typed TypeScript files. They are not stored in a database because they change infrequently and benefit from type safety and zero-latency access.

### VisaService

```typescript
interface VisaService {
  slug: 'study-visa' | 'visit-visa' | 'family-reunion'
  title: string
  shortDescription: string
  heroSubtitle: string
  overview: string[]          // Array of paragraphs
  eligibility: string[]       // Array of criteria
  documents: string[]         // Array of required documents
  process: ProcessStep[]      // Ordered application steps
  ctaText: string
}
```

**Instances**: 3 (Study Visa, Visit Visa, Family Reunion)

### Testimonial

```typescript
interface Testimonial {
  id: string
  clientName: string
  service: string            // e.g., 'Study Visa - UK'
  text: string
}
```

**Instances**: 6–8

### FAQItem

```typescript
interface FAQItem {
  question: string
  answer: string
}
```

**Instances**: 10–15

### ProcessStep

```typescript
interface ProcessStep {
  step: number               // 1–4
  title: string
  description: string
}
```

**Instances**: 4 (Initial Consultation, Document Preparation, Application Submission, Visa Approval)

### NavLink

```typescript
interface NavLink {
  label: string
  href: string
  children?: NavLink[]       // For dropdown menus (visa services)
}
```

### SiteConfig

```typescript
interface SiteConfig {
  name: string               // 'SkyRoute'
  tagline: string
  address: string            // Karachi office
  phone: string
  email: string
  workingHours: string
  socialLinks: {
    facebook?: string
    instagram?: string
    linkedin?: string
    whatsapp?: string
  }
}
```

### TrustMetric

```typescript
interface TrustMetric {
  value: string              // e.g., '500+', '98%', '10+'
  label: string              // e.g., 'Clients Served', 'Success Rate', 'Years Experience'
}
```

**Instances**: 3–4

## Entity Relationships

```
SiteConfig (singleton)
    └── used by: Navbar, Footer, Contact page, JSON-LD

VisaService (3)
    ├── displayed on: Service pages (study-visa, visit-visa, family-reunion)
    ├── linked from: Homepage services preview cards
    └── referenced by: Consultation form visa_type dropdown

TrustMetric (3–4)
    └── displayed on: Homepage trust section

Testimonial (6–8)
    └── displayed on: Homepage testimonials (static cards)

FAQItem (10–15)
    └── displayed on: FAQ page accordion

ProcessStep (4)
    └── displayed on: Homepage process section

ConsultationRequest (database)
    ├── created by: Consultation form submission
    ├── references: visa_type (matches VisaService.slug)
    └── triggers: email notification to SiteConfig.email
```
