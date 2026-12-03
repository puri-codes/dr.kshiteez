'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

type Page = { href: string; title: string };

const tokens = (s: string) =>
  s
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 2 && !['the', 'and', 'for', 'com', 'www', 'html', 'php'].includes(t));

/** Guesses what the visitor was after from the broken address. Renders nothing if there is no real match. */
export function SuggestedPages({ pages }: { pages: Page[] }) {
  const path = usePathname() || '';
  const wanted = tokens(path);
  if (!wanted.length) return null;

  const scored = pages
    .map((p) => {
      const have = tokens(`${p.href} ${p.title}`);
      const score = wanted.reduce(
        (n, w) => n + (have.some((h) => h === w) ? 2 : have.some((h) => h.startsWith(w) || w.startsWith(h)) ? 1 : 0),
        0,
      );
      return { ...p, score };
    })
    .filter((p) => p.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  if (!scored.length) return null;

  return (
    <section aria-labelledby="did-you-mean">
      <h2 id="did-you-mean" className="text-2xl md:text-3xl text-[#171717] tracking-tight">
        Were you looking for one of these?
      </h2>
      <ul className="mt-4 border-t border-gray-900/10">
        {scored.map((p) => (
          <li key={p.href} className="border-b border-gray-900/10">
            <Link href={p.href} className="group flex items-baseline justify-between gap-6 py-4">
              <span className="font-display text-xl text-gray-900 transition-colors group-hover:text-[#1a36e8]">{p.title}</span>
              <span className="text-sm text-gray-400 truncate">{p.href}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
