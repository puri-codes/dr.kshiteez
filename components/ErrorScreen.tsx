import React from 'react';
import Link from 'next/link';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { Label } from './Label';

type Props = {
  code: number | string;
  title: string;
  message: string;
  /** Extra line of help under the message */
  note?: string;
  /** Primary action(s); defaults to a link home */
  actions?: React.ReactNode;
  /** Optional block shown between the message and the page index */
  extra?: React.ReactNode;
  /** Small technical reference, e.g. an error digest */
  reference?: string;
};

const INDEX = [
  { href: '/services', label: 'Services', note: 'Knee and hip replacement, sports injuries, fractures' },
  { href: '/conditions', label: 'Conditions', note: 'Arthritis, ACL and meniscus tears, frozen shoulder' },
  { href: '/symptoms', label: 'Symptoms', note: 'Knee, hip, shoulder and back pain' },
  { href: '/recovery', label: 'Recovery', note: 'What to expect after surgery or injury' },
  { href: '/faq', label: 'FAQs', note: 'Common questions about orthopedic care' },
  { href: '/contact', label: 'Contact', note: 'Book an appointment in Bharatpur, Chitwan' },
];

export const primaryAction =
  'group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-black px-7 py-3 text-sm font-medium text-white transition-colors duration-300 hover:bg-neutral-800';
export const textAction =
  'inline-flex min-h-12 items-center text-sm font-medium text-gray-700 underline decoration-gray-300 underline-offset-4 transition-colors hover:text-[#1a36e8] hover:decoration-[#1a36e8]';

export function HomeAction({ children = 'Back to the home page' }: { children?: React.ReactNode }) {
  return (
    <Link href="/" className={primaryAction}>
      {children}
      <span className="h-2 w-2 rounded-full bg-white transition-transform duration-300 group-hover:scale-150" />
    </Link>
  );
}

export function ErrorScreen({ code, title, message, note, actions, extra, reference }: Props) {
  return (
    <div className="min-h-screen bg-white text-[#171717] font-sans">
      <Navbar />
      <main id="main-content" className="pt-32 md:pt-40 pb-20 md:pb-28">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="rise">
            <Label className="mb-6">{`Error ${code}`}</Label>
          </div>
          <h1 className="rise max-w-3xl text-5xl md:text-7xl text-[#1a36e8] tracking-tight leading-[1.05]" style={{ ['--rise-delay' as string]: '80ms' }}>
            {title}
          </h1>
          <p className="rise mt-6 max-w-xl text-lg text-gray-600 leading-relaxed" style={{ ['--rise-delay' as string]: '160ms' }}>
            {message}
          </p>
          {note && (
            <p className="rise mt-3 max-w-xl text-base text-gray-500 leading-relaxed" style={{ ['--rise-delay' as string]: '200ms' }}>
              {note}
            </p>
          )}

          <div className="rise mt-10 flex flex-wrap items-center gap-x-8 gap-y-2" style={{ ['--rise-delay' as string]: '240ms' }}>
            {actions ?? <HomeAction />}
            <a href="tel:+9779866366061" className={textAction}>
              Call +977 9866366061
            </a>
          </div>

          {extra && <div className="mt-14">{extra}</div>}

          <section className="mt-16 md:mt-20" aria-labelledby="error-index">
            <h2 id="error-index" className="text-2xl md:text-3xl text-[#171717] tracking-tight mb-2">
              Where to go from here
            </h2>
            <ul className="mt-4 border-t border-gray-900/10">
              {INDEX.map((item) => (
                <li key={item.href} className="border-b border-gray-900/10">
                  <Link href={item.href} className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                    <span className="font-display text-xl text-gray-900 transition-colors group-hover:text-[#1a36e8]">{item.label}</span>
                    <span className="text-sm text-gray-500 sm:text-right">{item.note}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <p className="mt-10 max-w-xl text-sm text-gray-500 leading-relaxed">
            Hurt and need help now? Please do not wait for this page. Call +977 9866366061 or go to your nearest emergency room.
          </p>
          {reference && <p className="mt-4 text-xs text-gray-400">Reference: {reference}</p>}
        </div>
      </main>
      <Footer />
    </div>
  );
}
