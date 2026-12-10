import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/dashboard/', '/workspace/', '/onboarding/'],
    },
    // Replace with your production domain
    sitemap: 'https://raft.app/sitemap.xml',
  };
}
