import type { MetadataRoute } from 'next'
import { getProjects } from '@/lib/projects'
import { getBaseUrl } from '@/lib/url'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getBaseUrl()
  return [{ url: baseUrl }, ...getProjects().map(({ slug }) => ({ url: `${baseUrl}/work/${slug}` }))]
}
