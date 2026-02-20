import { z } from "zod"

export const consultationSchema = z.object({
  full_name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(100, "Name must be 100 characters or less."),
  email: z
    .string()
    .email("Please enter a valid email address."),
  phone: z
    .string()
    .min(7, "Phone number must be at least 7 characters.")
    .max(20, "Phone number must be 20 characters or less."),
  visa_type: z.enum(["study", "visit", "family-reunion"], {
    message: "Please select a visa type.",
  }),
  country_interest: z
    .string()
    .max(100, "Country must be 100 characters or less.")
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(2000, "Message must be 2000 characters or less."),
})

export type ConsultationFormValues = z.infer<typeof consultationSchema>
