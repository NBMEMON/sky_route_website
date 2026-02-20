import { NextRequest, NextResponse } from "next/server"

import { consultationSchema } from "@/lib/validation"
import { getSupabase } from "@/lib/supabase"
import { sendConsultationNotification } from "@/lib/email"

// In-memory rate limiting
const rateLimitMap = new Map<
  string,
  { count: number; resetTime: number }
>()

const RATE_LIMIT_MAX = 10
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000 // 1 hour

function getRateLimitInfo(ip: string): {
  allowed: boolean
  retryAfterSeconds: number
} {
  const now = Date.now()
  const entry = rateLimitMap.get(ip)

  if (!entry || now > entry.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS })
    return { allowed: true, retryAfterSeconds: 0 }
  }

  if (entry.count >= RATE_LIMIT_MAX) {
    const retryAfterSeconds = Math.ceil((entry.resetTime - now) / 1000)
    return { allowed: false, retryAfterSeconds }
  }

  entry.count++
  return { allowed: true, retryAfterSeconds: 0 }
}

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const forwarded = request.headers.get("x-forwarded-for")
    const realIp = request.headers.get("x-real-ip")
    const ip = forwarded?.split(",")[0]?.trim() || realIp || "unknown"

    const { allowed, retryAfterSeconds } = getRateLimitInfo(ip)

    if (!allowed) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many requests. Please try again later.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(retryAfterSeconds) },
        }
      )
    }

    // Parse and validate body
    const body = await request.json()
    const result = consultationSchema.safeParse(body)

    if (!result.success) {
      const errors = result.error.issues.map((err) => ({
        field: err.path.join("."),
        message: err.message,
      }))

      return NextResponse.json(
        {
          success: false,
          message: "Validation failed. Please check your input.",
          errors,
        },
        { status: 400 }
      )
    }

    // Insert into Supabase
    const { error: dbError } = await getSupabase()
      .from("consultation_requests")
      .insert({
        full_name: result.data.full_name,
        email: result.data.email,
        phone: result.data.phone,
        visa_type: result.data.visa_type,
        country_interest: result.data.country_interest || null,
        message: result.data.message,
      })

    if (dbError) {
      console.error("Supabase insert error:", dbError)
      return NextResponse.json(
        {
          success: false,
          message: "An unexpected error occurred. Please try again later.",
        },
        { status: 500 }
      )
    }

    // Fire-and-forget email notification
    sendConsultationNotification(result.data).catch(console.error)

    return NextResponse.json(
      {
        success: true,
        message:
          "Your consultation request has been submitted successfully. Our team will contact you within 24 hours.",
      },
      { status: 201 }
    )
  } catch (error) {
    console.error("Consultation API error:", error)
    return NextResponse.json(
      {
        success: false,
        message: "An unexpected error occurred. Please try again later.",
      },
      { status: 500 }
    )
  }
}
