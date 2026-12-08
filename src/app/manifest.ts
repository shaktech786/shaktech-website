import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'ShakTech Labs',
    short_name: 'ShakTech',
    description: 'A founder-led product engineering studio.',
    start_url: '/',
    display: 'browser',
    background_color: '#030712',
    theme_color: '#030712',
    icons: [
      { src: '/icon.png', sizes: '192x192', type: 'image/png' },
      { src: '/shaktech-logo.png', sizes: '256x256', type: 'image/png' },
    ],
  }
}
