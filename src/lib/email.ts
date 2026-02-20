import nodemailer from "nodemailer"

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 587,
  secure: Number(process.env.SMTP_PORT) === 465,
  auth: {
    user: process.env.SMTP_EMAIL,
    pass: process.env.SMTP_PASS,
  },
})

interface ConsultationData {
  full_name: string
  email: string
  phone: string
  visa_type: string
  country_interest?: string
  message: string
}

const visaTypeLabels: Record<string, string> = {
  study: "Study Visa",
  visit: "Visit Visa",
  "family-reunion": "Family Reunion",
}

export async function sendConsultationNotification(
  data: ConsultationData
): Promise<void> {
  try {
    // Skip email if credentials not configured
    if (
      !process.env.SMTP_EMAIL ||
      !process.env.SMTP_PASS ||
      process.env.SMTP_EMAIL.includes("your-") ||
      process.env.SMTP_PASS.includes("your-")
    ) {
      console.log("Email credentials not configured. Skipping email notification.")
      return
    }

    const visaLabel = visaTypeLabels[data.visa_type] || data.visa_type

    await transporter.sendMail({
      from: `"SkyRoute Website" <${process.env.SMTP_EMAIL}>`,
      to: process.env.SMTP_EMAIL,
      subject: `New Consultation Request — ${data.full_name} (${visaLabel})`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: #1e3a5f; padding: 24px; border-radius: 8px 8px 0 0;">
            <h1 style="color: #ffffff; margin: 0; font-size: 22px;">
              New Consultation Request
            </h1>
          </div>
          <div style="border: 1px solid #e5e7eb; border-top: none; padding: 24px; border-radius: 0 0 8px 8px;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px 0; font-weight: bold; color: #374151; width: 140px; vertical-align: top;">
                  Full Name:
                </td>
                <td style="padding: 10px 0; color: #111827;">
                  ${escapeHtml(data.full_name)}
                </td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: bold; color: #374151; vertical-align: top;">
                  Email:
                </td>
                <td style="padding: 10px 0; color: #111827;">
                  <a href="mailto:${escapeHtml(data.email)}" style="color: #2563eb;">
                    ${escapeHtml(data.email)}
                  </a>
                </td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: bold; color: #374151; vertical-align: top;">
                  Phone:
                </td>
                <td style="padding: 10px 0; color: #111827;">
                  <a href="tel:${escapeHtml(data.phone)}" style="color: #2563eb;">
                    ${escapeHtml(data.phone)}
                  </a>
                </td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: bold; color: #374151; vertical-align: top;">
                  Visa Type:
                </td>
                <td style="padding: 10px 0; color: #111827;">
                  ${escapeHtml(visaLabel)}
                </td>
              </tr>
              ${
                data.country_interest
                  ? `<tr>
                <td style="padding: 10px 0; font-weight: bold; color: #374151; vertical-align: top;">
                  Country of Interest:
                </td>
                <td style="padding: 10px 0; color: #111827;">
                  ${escapeHtml(data.country_interest)}
                </td>
              </tr>`
                  : ""
              }
              <tr>
                <td style="padding: 10px 0; font-weight: bold; color: #374151; vertical-align: top;">
                  Message:
                </td>
                <td style="padding: 10px 0; color: #111827; white-space: pre-wrap;">
                  ${escapeHtml(data.message)}
                </td>
              </tr>
            </table>
            <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;" />
            <p style="color: #6b7280; font-size: 13px; margin: 0;">
              This message was sent from the SkyRoute website consultation form.
            </p>
          </div>
        </div>
      `,
    })
  } catch (error) {
    console.error("Failed to send consultation notification email:", error)
  }
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;")
}
