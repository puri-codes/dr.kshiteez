import React from 'react';

const SMALL = new Set(['a', 'an', 'the', 'of', 'in', 'and', 'to', 'for']);

/** Turns a SHOUTING string into readable title case, e.g. "ABOUT — ORTHOPEDIC SURGEON NEPAL" */
export function titleCase(input: string) {
  // Already written in normal case: leave it exactly as authored
  if (input !== input.toUpperCase()) return input;
  return input
    .toLowerCase()
    .split(' ')
    .map((w, i) => (i > 0 && SMALL.has(w) ? w : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(' ');
}

type LabelProps = {
  children: string;
  className?: string;
  tone?: 'default' | 'light';
};

/** Small section label: a short hand-set rule and a quiet title-case line. */
export const Label: React.FC<LabelProps> = ({ children, className = '', tone = 'default' }) => (
  <p
    className={`inline-flex items-center gap-3 text-[0.95rem] font-medium ${
      tone === 'light' ? 'text-blue-100/90' : 'text-gray-700'
    } ${className}`}
  >
    <span aria-hidden="true" className="h-px w-8 bg-[#1a36e8]" />
    {titleCase(children)}
  </p>
);
