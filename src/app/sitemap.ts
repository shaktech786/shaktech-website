import { MetadataRoute } from 'next'
import { siteUrl } from '@/lib/site'

// The date each page's content last changed. Update it with the page: a date
// that moves on every deploy teaches Google to ignore lastmod.
const pages = [
  { path: '', lastModified: '2026-12-18' },
  { path: '/services', lastModified: '2026-12-18' },
  { path: '/portfolio', lastModified: '2026-11-17' },
  { path: '/pricing', lastModified: '2026-12-18' },
  { path: '/offers', lastModified: '2026-12-18' },
  { path: '/enablement', lastModified: '2026-12-18' },
  { path: '/about', lastModified: '2026-12-18' },
  { path: '/contact', lastModified: '2026-12-18' },
  { path: '/privacy', lastModified: '2026-12-20' },
  { path: '/terms', lastModified: '2026-12-18' },
]

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(({ path, lastModified }) => ({ url: `${siteUrl}${path}`, lastModified }))
}
