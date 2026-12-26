import { site } from '@content/site'

/** The final domain if set, otherwise the address Vercel gives the project. */
export function getBaseUrl(): string {
  if (site.url) return site.url
  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL
  return vercelHost ? `https://${vercelHost}` : 'http://localhost:3000'
}
