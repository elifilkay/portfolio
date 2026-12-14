// Public URL of the site, used for absolute links in metadata (link previews, sitemap).
// On Vercel the production domain is provided automatically; NEXT_PUBLIC_SITE_URL overrides it.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");
