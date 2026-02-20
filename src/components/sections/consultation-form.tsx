"use client"

import { useState } from "react"
import { useSearchParams } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { consultationSchema, ConsultationFormValues } from "@/lib/validation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { FadeIn } from "@/components/animation/fade-in"
import { Loader2, CheckCircle, AlertCircle } from "lucide-react"

export function ConsultationForm() {
  const searchParams = useSearchParams()
  const preselectedType = searchParams.get("type") || ""

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [serverError, setServerError] = useState("")

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
  } = useForm<ConsultationFormValues>({
    resolver: zodResolver(consultationSchema),
    defaultValues: {
      full_name: "",
      email: "",
      phone: "",
      visa_type: (preselectedType as ConsultationFormValues["visa_type"]) || undefined,
      country_interest: "",
      message: "",
    },
  })

  async function onSubmit(data: ConsultationFormValues) {
    setIsSubmitting(true)
    setServerError("")

    try {
      const response = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (response.ok) {
        setIsSuccess(true)
        reset()
      } else if (response.status === 429) {
        setServerError("Too many requests. Please try again later.")
      } else if (response.status === 400 && result.errors) {
        setServerError(result.errors.map((e: { message: string }) => e.message).join(". "))
      } else {
        setServerError(result.message || "Something went wrong. Please try again.")
      }
    } catch {
      setServerError("Network error. Please check your connection and try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSuccess) {
    return (
      <FadeIn>
        <div className="rounded-xl border border-green-200 bg-green-50 p-8 text-center">
          <CheckCircle className="mx-auto h-12 w-12 text-green-600" />
          <h3 className="mt-4 text-h4 font-heading font-semibold text-green-900">
            Request Submitted Successfully!
          </h3>
          <p className="mt-2 text-body text-green-700">
            Thank you for your interest. Our team will contact you within 24 hours.
          </p>
          <Button
            onClick={() => setIsSuccess(false)}
            variant="outline"
            className="mt-6 rounded-xl"
          >
            Submit Another Request
          </Button>
        </div>
      </FadeIn>
    )
  }

  return (
    <FadeIn>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {serverError && (
          <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
            <p className="text-body-sm text-red-700">{serverError}</p>
          </div>
        )}

        <div>
          <label htmlFor="full_name" className="block text-body-sm font-medium text-neutral-700 mb-1.5">
            Full Name <span className="text-red-500">*</span>
          </label>
          <Input
            id="full_name"
            placeholder="Enter your full name"
            className="rounded-xl"
            {...register("full_name")}
          />
          {errors.full_name && (
            <p className="mt-1 text-body-sm text-red-600">{errors.full_name.message}</p>
          )}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="email" className="block text-body-sm font-medium text-neutral-700 mb-1.5">
              Email <span className="text-red-500">*</span>
            </label>
            <Input
              id="email"
              type="email"
              placeholder="your@email.com"
              className="rounded-xl"
              {...register("email")}
            />
            {errors.email && (
              <p className="mt-1 text-body-sm text-red-600">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="phone" className="block text-body-sm font-medium text-neutral-700 mb-1.5">
              Phone <span className="text-red-500">*</span>
            </label>
            <Input
              id="phone"
              type="tel"
              placeholder="+92-300-1234567"
              className="rounded-xl"
              {...register("phone")}
            />
            {errors.phone && (
              <p className="mt-1 text-body-sm text-red-600">{errors.phone.message}</p>
            )}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="visa_type" className="block text-body-sm font-medium text-neutral-700 mb-1.5">
              Visa Type <span className="text-red-500">*</span>
            </label>
            <Select
              defaultValue={preselectedType || undefined}
              onValueChange={(value) => setValue("visa_type", value as ConsultationFormValues["visa_type"])}
            >
              <SelectTrigger id="visa_type" className="rounded-xl">
                <SelectValue placeholder="Select visa type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="study">Study Visa</SelectItem>
                <SelectItem value="visit">Visit Visa</SelectItem>
                <SelectItem value="family-reunion">Family Reunion Visa</SelectItem>
              </SelectContent>
            </Select>
            {errors.visa_type && (
              <p className="mt-1 text-body-sm text-red-600">{errors.visa_type.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="country_interest" className="block text-body-sm font-medium text-neutral-700 mb-1.5">
              Country of Interest
            </label>
            <Input
              id="country_interest"
              placeholder="e.g., United Kingdom"
              className="rounded-xl"
              {...register("country_interest")}
            />
          </div>
        </div>

        <div>
          <label htmlFor="message" className="block text-body-sm font-medium text-neutral-700 mb-1.5">
            Message <span className="text-red-500">*</span>
          </label>
          <Textarea
            id="message"
            rows={5}
            placeholder="Tell us about your visa requirements..."
            className="rounded-xl resize-none"
            {...register("message")}
          />
          {errors.message && (
            <p className="mt-1 text-body-sm text-red-600">{errors.message.message}</p>
          )}
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-xl bg-sky-700 hover:bg-sky-800 transition-colors h-12 text-body font-medium"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Submitting...
            </>
          ) : (
            "Submit Consultation Request"
          )}
        </Button>
      </form>
    </FadeIn>
  )
}
