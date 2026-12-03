import type { Metadata } from 'next';
import { ErrorScreen } from '../components/ErrorScreen';
import { SuggestedPages } from '../components/SuggestedPages';
import { services } from '../lib/content/services';
import { conditions } from '../lib/content/conditions';
import { symptoms } from '../lib/content/symptoms';
import { recovery } from '../lib/content/recovery';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
};

const pages = [
  ...Object.entries(services).map(([s, p]) => ({ href: `/services/${s}`, title: p.title })),
  ...Object.entries(conditions).map(([s, p]) => ({ href: `/conditions/${s}`, title: p.title })),
  ...Object.entries(symptoms).map(([s, p]) => ({ href: `/symptoms/${s}`, title: p.title })),
  ...Object.entries(recovery).map(([s, p]) => ({ href: `/recovery/${s}`, title: p.title })),
  { href: '/blogs', title: 'Blogs' },
  { href: '/about', title: 'About Dr. Kshiteez Puri' },
  { href: '/experience', title: 'Experience' },
  { href: '/faq', title: 'FAQs' },
  { href: '/contact', title: 'Contact' },
];

export default function NotFound() {
  return (
    <ErrorScreen
      code={404}
      title="This page isn't here."
      message="The address may have a typo, or the page has moved or been removed."
      note="Check the address, or pick up from one of the pages below."
      extra={<SuggestedPages pages={pages} />}
    />
  );
}
