import { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://skyroute.pk"

  const routes = [
    "",
    "/about",
    "/consultation",
    "/contact",
    "/faq",
    "/study-visa",
    "/visit-visa",
    "/family-reunion",
    "/privacy-policy",
    "/terms",
  ]

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/consultation" ? 0.9 : 0.7,
  }))
}
