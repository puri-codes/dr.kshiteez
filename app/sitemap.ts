import type { MetadataRoute } from 'next';
import { services } from '../lib/content/services';
import { conditions } from '../lib/content/conditions';
import { symptoms } from '../lib/content/symptoms';
import { recovery } from '../lib/content/recovery';
import { getPublishedBlogPosts } from '../lib/blog';
import { SITE_URL } from '../lib/seo';

export const revalidate = 3600;

// Bump when the static page copy changes; blog posts use their own updated date.
const CONTENT_UPDATED = new Date('2026-12-04');

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entry = (path: string, priority: number, changeFrequency: 'weekly' | 'monthly', lastModified = CONTENT_UPDATED) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  });

  const entries: MetadataRoute.Sitemap = [
    entry('/', 1, 'weekly'),
    entry('/about', 0.9, 'monthly'),
    entry('/services', 0.9, 'monthly'),
    entry('/conditions', 0.8, 'monthly'),
    entry('/symptoms', 0.7, 'monthly'),
    entry('/recovery', 0.7, 'monthly'),
    entry('/expertise', 0.7, 'monthly'),
    entry('/experience', 0.6, 'monthly'),
    entry('/faq', 0.7, 'monthly'),
    entry('/contact', 0.8, 'monthly'),
    entry('/blogs', 0.8, 'weekly'),
    ...Object.keys(services).map((s) => entry(`/services/${s}`, 0.8, 'monthly')),
    ...Object.keys(conditions).map((s) => entry(`/conditions/${s}`, 0.7, 'monthly')),
    ...Object.keys(symptoms).map((s) => entry(`/symptoms/${s}`, 0.6, 'monthly')),
    ...Object.keys(recovery).map((s) => entry(`/recovery/${s}`, 0.6, 'monthly')),
  ];

  try {
    const posts = await getPublishedBlogPosts();
    posts
      .filter((p) => !String(p.metaRobots ?? '').includes('noindex'))
      .forEach((p) =>
      entries.push(entry(`/blogs/${p.slug}`, 0.6, 'monthly', new Date(p.updatedAt || p.publishedAt || p.createdAt))),
    );
  } catch {
    // Database unavailable at build time: ship the static pages rather than failing the build.
  }
  return entries;
}
