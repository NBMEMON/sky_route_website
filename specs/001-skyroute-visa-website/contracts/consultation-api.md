# API Contract: Consultation Form Submission

**Endpoint**: `POST /api/consultation`
**Authentication**: None (public endpoint)
**Rate Limit**: 10 requests per IP per hour

## Request

**Content-Type**: `application/json`

### Request Body

```json
{
  "full_name": "Ahmed Khan",
  "email": "ahmed@example.com",
  "phone": "+92-300-1234567",
  "visa_type": "study",
  "country_interest": "United Kingdom",
  "message": "I am interested in pursuing a Master's degree in the UK. Please advise on the visa process and requirements."
}
```

### Field Validation

| Field | Type | Required | Rules |
|-------|------|----------|-------|
| full_name | string | Yes | 2–100 chars, trimmed |
| email | string | Yes | Valid email format (RFC 5322) |
| phone | string | Yes | 7–20 chars |
| visa_type | string | Yes | One of: `study`, `visit`, `family-reunion` |
| country_interest | string | No | Max 100 chars if provided |
| message | string | Yes | 10–2000 chars, trimmed |

## Responses

### 201 Created — Success

```json
{
  "success": true,
  "message": "Your consultation request has been submitted successfully. Our team will contact you within 24 hours."
}
```

**Side effects**:
1. Row inserted into `consultation_requests` table in Supabase
2. Email notification sent to SkyRoute staff via Nodemailer

### 400 Bad Request — Validation Error

```json
{
  "success": false,
  "message": "Please fix the following errors.",
  "errors": [
    {
      "field": "email",
      "message": "Please enter a valid email address."
    },
    {
      "field": "message",
      "message": "Message must be at least 10 characters."
    }
  ]
}
```

### 429 Too Many Requests — Rate Limited

```json
{
  "success": false,
  "message": "Too many requests. Please try again later."
}
```

**Headers**: `Retry-After: 3600` (seconds)

### 500 Internal Server Error — Server Failure

```json
{
  "success": false,
  "message": "Something went wrong. Please try again or contact us directly at [email]."
}
```

**Note**: If the database insert succeeds but email fails, the API still returns `201` to the client. Email failure is logged server-side.

## Zod Schema

```typescript
import { z } from 'zod'

export const consultationSchema = z.object({
  full_name: z
    .string()
    .trim()
    .min(2, 'Name must be at least 2 characters.')
    .max(100, 'Name must be 100 characters or less.'),
  email: z
    .string()
    .email('Please enter a valid email address.'),
  phone: z
    .string()
    .min(7, 'Phone number must be at least 7 characters.')
    .max(20, 'Phone number must be 20 characters or less.'),
  visa_type: z
    .enum(['study', 'visit', 'family-reunion'], {
      errorMap: () => ({ message: 'Please select a visa type.' }),
    }),
  country_interest: z
    .string()
    .max(100, 'Country must be 100 characters or less.')
    .optional()
    .or(z.literal('')),
  message: z
    .string()
    .trim()
    .min(10, 'Message must be at least 10 characters.')
    .max(2000, 'Message must be 2000 characters or less.'),
})

export type ConsultationFormData = z.infer<typeof consultationSchema>
```

## Flow Diagram

```
Client (Browser)
    │
    ├── 1. User fills form (React Hook Form + Zod client validation)
    │
    ├── 2. POST /api/consultation (JSON body)
    │
    └── 3. Receives JSON response (201/400/429/500)

Server (API Route)
    │
    ├── 1. Check rate limit (IP-based, in-memory)
    │       └── 429 if exceeded
    │
    ├── 2. Parse and validate body (Zod)
    │       └── 400 if invalid
    │
    ├── 3. Insert into Supabase `consultation_requests`
    │       └── 500 if database error
    │
    ├── 4. Send email via Nodemailer (async, non-blocking)
    │       └── Log error if fails (do NOT return 500)
    │
    └── 5. Return 201 success
```
