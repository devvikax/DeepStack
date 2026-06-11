import { MetadataRoute } from 'next';
import { BACKEND_URL } from '@/config/api';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://deepstack.tech';

  let projects: any[] = [];
  try {
    const res = await fetch(`${BACKEND_URL}/api/public/data`, { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      projects = data.projects || [];
    }
  } catch (error) {
    console.error('Sitemap project fetch failed:', error);
  }

  const projectUrls = projects.map((p) => ({
    url: `${baseUrl}/projects/${p.slug}`,
    lastModified: new Date(p.updatedAt || new Date()),
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/cookies`,
      lastModified: new Date(),
    },
    ...projectUrls,
  ];
}
