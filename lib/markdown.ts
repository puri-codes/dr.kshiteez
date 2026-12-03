import { SITE_URL } from './seo';
import { services } from './content/services';
import { conditions } from './content/conditions';
import { symptoms } from './content/symptoms';
import { recovery } from './content/recovery';

export const MD_TYPES = {
  services: { label: 'Services', data: services },
  conditions: { label: 'Conditions', data: conditions },
  symptoms: { label: 'Symptoms', data: symptoms },
  recovery: { label: 'Recovery', data: recovery },
} as const;

export type MdType = keyof typeof MD_TYPES;

type AnyPage = Record<string, any>;

const list = (items?: string[]) => (items && items.length ? items.map((i) => `- ${i}`).join('\n') : '');

function block(heading: string, body: string) {
  return body ? `## ${heading}\n\n${body}\n` : '';
}

/** Markdown twin of an HTML content page, generated from the same source data. */
export function pageToMarkdown(type: MdType, slug: string): string | null {
  const page = (MD_TYPES[type].data as Record<string, AnyPage>)[slug];
  if (!page) return null;
  const url = `${SITE_URL}/${type}/${slug}`;
  const parts: string[] = [
    `# ${page.h1}`,
    `> ${page.summary}`,
    `Source: ${url}  \nBy Dr. Kshiteez Puri, orthopedic surgeon, Bharatpur, Chitwan, Nepal.`,
    (page.introParagraphs ?? []).join('\n\n'),
  ];
  (page.sections ?? []).forEach((s: { heading: string; content: string[] }) =>
    parts.push(block(s.heading, s.content.join('\n\n'))),
  );
  parts.push(
    block('Possible causes', list(page.possibleCauses)),
    block('When to see a doctor', list(page.whenToSeeDoctor)),
    block('Treatment options', list(page.treatments)),
    block('Benefits', list(page.benefits)),
    block('Risks', list(page.risks)),
    block('Alternatives', list(page.alternatives)),
    block('Recovery timeline', (page.timeline ?? []).map((t: any) => `- **${t.phase}** (${t.duration}): ${t.activities.join('; ')}`).join('\n')),
    block('Recovery', typeof page.recovery === 'string' ? page.recovery : ''),
    block('Recovery tips', list(page.tips)),
    block('Frequently asked questions', (page.faqs ?? []).map((f: any) => `### ${f.q}\n\n${f.a}`).join('\n\n')),
    `---\nBook a consultation: ${SITE_URL}/contact · Phone: +977 9866366061`,
  );
  return parts.filter(Boolean).join('\n\n') + '\n';
}

export function siteMapMarkdown(): string {
  const section = (type: MdType) =>
    `## ${MD_TYPES[type].label}\n\n` +
    Object.entries(MD_TYPES[type].data as Record<string, AnyPage>)
      .map(([slug, p]) => `- [${p.title}](${SITE_URL}/${type}/${slug}.md): ${p.summary}`)
      .join('\n');
  return [
    '# Dr. Kshiteez Puri: site map',
    '> Every page below has a plain Markdown version (add `.md` to the URL). The normal web page is at the same address without `.md`.',
    section('services'),
    section('conditions'),
    section('symptoms'),
    section('recovery'),
    `## Other pages\n\n- [About](${SITE_URL}/about)\n- [Experience](${SITE_URL}/experience)\n- [FAQs](${SITE_URL}/faq)\n- [Blogs](${SITE_URL}/blogs)\n- [Contact](${SITE_URL}/contact)`,
  ].join('\n\n') + '\n';
}

export function llmsTxt(): string {
  const items = (type: MdType) =>
    Object.entries(MD_TYPES[type].data as Record<string, AnyPage>)
      .map(([slug, p]) => `- [${p.title}](${SITE_URL}/${type}/${slug}.md): ${p.summary}`)
      .join('\n');
  return `# Dr. Kshiteez Puri

> Dr. Kshiteez Puri is an orthopedic surgeon in Bharatpur, Chitwan, Nepal. He treats knee and hip problems, sports injuries, fractures, arthritis and back pain. He holds an MBBS from Taishan Medical University and completed specialist training in orthopedics (NBMS) at Grande International Hospital.

A full list of pages with plain Markdown versions is at ${SITE_URL}/sitemap.md. Each page below has a Markdown answer at the same address with \`.md\` added.

## Services

${items('services')}

## Conditions

${items('conditions')}

## Symptoms

${items('symptoms')}

## Recovery guides

${items('recovery')}

## About and contact

- [About Dr. Kshiteez Puri](${SITE_URL}/about): qualifications, training and approach
- [Experience](${SITE_URL}/experience): clinical training and background
- [FAQs](${SITE_URL}/faq): common questions about orthopedic care
- [Contact](${SITE_URL}/contact): appointments, phone +977 9866366061, email kshiteez_puri@outlook.com

## Notes

This is general educational information, not a diagnosis. Please see a doctor for advice about your own condition.
`;
}
