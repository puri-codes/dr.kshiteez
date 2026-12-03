import Link from 'next/link';
import { Reveal } from './Reveal';
import { services } from '../lib/content/services';
import { conditions } from '../lib/content/conditions';
import { recovery } from '../lib/content/recovery';

export type RelatedLink = { href: string; label: string; note: string };

// Treatment/condition pages and their matching recovery guide.
const RECOVERY_FOR: Record<string, string> = {
  'knee-replacement': 'knee-replacement-recovery',
  arthroscopy: 'arthroscopy-recovery',
  'fracture-management': 'fracture-recovery',
  'sports-injury-treatment': 'acl-recovery',
  'acl-tear': 'acl-recovery',
};

const SERVICE_FOR_RECOVERY: Record<string, string> = {
  'knee-replacement-recovery': 'knee-replacement',
  'arthroscopy-recovery': 'arthroscopy',
  'fracture-recovery': 'fracture-management',
  'acl-recovery': 'sports-injury-treatment',
};

type Source = { relatedServices?: string[]; relatedConditions?: string[] };

export function buildRelated(kind: 'service' | 'condition' | 'recovery', slug: string, page: Source): RelatedLink[] {
  const out: RelatedLink[] = [];
  const add = (l: RelatedLink) => {
    if (!out.some((o) => o.href === l.href)) out.push(l);
  };

  if (kind !== 'recovery' && RECOVERY_FOR[slug] && recovery[RECOVERY_FOR[slug]]) {
    const r = recovery[RECOVERY_FOR[slug]];
    add({ href: `/recovery/${RECOVERY_FOR[slug]}`, label: r.title, note: 'What to expect after treatment' });
  }
  if (kind === 'recovery' && SERVICE_FOR_RECOVERY[slug] && services[SERVICE_FOR_RECOVERY[slug]]) {
    const s = services[SERVICE_FOR_RECOVERY[slug]];
    add({ href: `/services/${SERVICE_FOR_RECOVERY[slug]}`, label: s.title, note: 'About the treatment' });
  }
  (page.relatedServices ?? []).forEach((s) => {
    if (services[s]) add({ href: `/services/${s}`, label: services[s].title, note: 'Treatment' });
  });
  (page.relatedConditions ?? []).forEach((c) => {
    if (conditions[c]) add({ href: `/conditions/${c}`, label: conditions[c].title, note: 'Condition' });
  });
  return out.slice(0, 6);
}

export function RelatedLinks({ links, heading = 'Keep reading' }: { links: RelatedLink[]; heading?: string }) {
  if (!links.length) return null;
  return (
    <section className="py-12 md:py-16 bg-white" aria-labelledby="keep-reading">
      <div className="container mx-auto px-6 max-w-4xl">
        <Reveal>
          <h2 id="keep-reading" className="text-2xl sm:text-3xl text-[#1a36e8] tracking-tight mb-6 border-b border-gray-200 pb-3">
            {heading}
          </h2>
        </Reveal>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
          {links.map((l) => (
            <li key={l.href} className="border-b border-gray-100">
              <Link href={l.href} className="group flex items-baseline justify-between gap-4 py-4">
                <span className="font-display text-lg text-gray-900 group-hover:text-[#1a36e8] transition-colors">{l.label}</span>
                <span className="text-xs text-gray-500 shrink-0">{l.note}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
