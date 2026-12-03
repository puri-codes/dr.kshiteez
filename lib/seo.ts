export const SITE_URL = 'https://kshiteezpuri.com.np';
export const SITE_NAME = 'Dr. Kshiteez Puri';
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export type Crumb = { name: string; path: string };

export function abs(path: string) {
  return path.startsWith('http') ? path : `${SITE_URL}${path === '/' ? '' : path}`;
}

/** Serialize JSON-LD safely for an inline <script> (prevents "</script>" breakouts). */
export function jsonLdString(data: unknown) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function breadcrumbLd(crumbs: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: abs(c.path),
    })),
  };
}

export function faqLd(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

/** A medical information page, written and reviewed by the practising surgeon. */
export function medicalPageLd(opts: {
  path: string;
  name: string;
  description: string;
  about?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    '@id': `${abs(opts.path)}#webpage`,
    url: abs(opts.path),
    name: opts.name,
    description: opts.description,
    inLanguage: 'en',
    isPartOf: { '@id': WEBSITE_ID },
    about: opts.about ? { '@type': 'MedicalEntity', name: opts.about } : undefined,
    author: { '@id': ORG_ID },
    reviewedBy: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
  };
}

type PageKind = 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage' | 'ProfilePage';

/** A typed page that points at the one site entity instead of redefining it. */
export function pageLd(opts: {
  kind: PageKind;
  path: string;
  name: string;
  description: string;
  items?: { name: string; path: string }[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': opts.kind,
    '@id': `${abs(opts.path)}#webpage`,
    url: abs(opts.path),
    name: opts.name,
    description: opts.description,
    inLanguage: 'en',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
    ...(opts.kind === 'AboutPage' || opts.kind === 'ProfilePage' ? { mainEntity: { '@id': ORG_ID } } : {}),
    ...(opts.items
      ? {
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: opts.items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, url: abs(it.path) })),
          },
        }
      : {}),
  };
}
