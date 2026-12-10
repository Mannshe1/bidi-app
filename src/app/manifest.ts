import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'BIDI - Le goût des bonnes adresses',
    short_name: 'BIDI',
    description: 'Le guide culinaire des bonnes adresses d\'Ebolowa.',
    start_url: '/',
    display: 'standalone',
    background_color: '#F7F3EC', // Couleur Papier
    theme_color: '#F7F3EC',
    icons: [
      {
        src: '/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}