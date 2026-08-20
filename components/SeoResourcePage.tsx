import Link from 'next/link';
import type { ReactNode } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { Reveal } from './Reveal';

export type FaqItem = {
  question: string;
  answer: string;
};

export type ResourceSection = {
  title: string;
  body: ReactNode;
};

type SeoResourcePageProps = {
  eyebrow: string;
  title: string;
  summary: string;
  intro: string;
  sections: ResourceSection[];
  faqs?: FaqItem[];
  relatedLinks: Array<{ href: string; label: string }>;
  breadcrumb: Array<{ label: string; href?: string }>;
  canonical: string;
  imageAlt?: string;
};

export function SeoResourcePage({
  eyebrow,
  title,
  summary,
  intro,
  sections,
  faqs = [],
  relatedLinks,
  breadcrumb,
  canonical,
  imageAlt = 'Dr. Kshiteez Puri orthopedic profile image',
}: SeoResourcePageProps) {
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://kshiteezpuri.com.np/' },
    ...breadcrumb.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 2,
      name: item.label,
      ...(item.href ? { item: `https://kshiteezpuri.com.np${item.href}` } : {}),
    })),
  ];

  return (
    <div className="min-h-screen bg-white text-[#171717] font-sans selection:bg-[#1a36e8] selection:text-white">
      <Navbar />
      <main className="pt-32">
        <section className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-8">
                <Reveal>
                  <p className="text-sm font-medium text-gray-500 uppercase tracking-widest mb-5">
                    {eyebrow}
                  </p>
                </Reveal>
                <Reveal delay={80}>
                  <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium text-[#1a36e8] leading-tight tracking-tight">
                    {title}
                  </h1>
                </Reveal>
                <Reveal delay={160}>
                  <p className="mt-6 text-xl text-gray-700 leading-relaxed max-w-3xl">
                    {summary}
                  </p>
                </Reveal>
                <Reveal delay={220}>
                  <div className="mt-8 space-y-4 text-gray-600 leading-relaxed max-w-3xl">
                    <p>{intro}</p>
                  </div>
                </Reveal>
              </div>
              <div className="lg:col-span-4">
                <Reveal delay={140}>
                  <div className="rounded-[2rem] border border-gray-100 bg-brand-light/30 p-6 shadow-sm">
                    <div className="rounded-[1.5rem] overflow-hidden">
                      <img
                        src="/images/dr-kshiteez-puri.jpeg"
                        alt={imageAlt}
                        className="h-full w-full object-cover aspect-[4/5]"
                        loading="eager"
                      />
                    </div>
                    <div className="mt-5">
                      <p className="text-sm font-semibold uppercase tracking-widest text-gray-500">Dr. Kshiteez Puri</p>
                      <p className="mt-2 text-sm text-gray-600">
                        Orthopedic doctor in Bharatpur, Chitwan, Nepal with verified contact and profile details already on the site.
                      </p>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <section className="py-10 border-y border-gray-100 bg-white">
          <div className="container mx-auto px-6 max-w-7xl">
            <nav aria-label="Breadcrumb" className="text-sm text-gray-500">
              <ol className="flex flex-wrap items-center gap-2">
                {breadcrumb.map((item, index) => (
                  <li key={item.label} className="flex items-center gap-2">
                    {index > 0 ? <span aria-hidden="true">/</span> : null}
                    {item.href ? (
                      <Link href={item.href} className="hover:text-[#1a36e8] transition-colors">
                        {item.label}
                      </Link>
                    ) : (
                      <span className="text-gray-700">{item.label}</span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-brand-light/30">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
              <div className="md:col-span-4">
                <Reveal>
                  <p className="text-sm font-medium text-gray-500 uppercase tracking-widest mb-4">
                    ANSWER-FIRST OVERVIEW
                  </p>
                </Reveal>
                <Reveal delay={80}>
                  <h2 className="text-3xl md:text-4xl font-medium text-[#1a36e8] tracking-tight">
                    Direct, useful guidance
                  </h2>
                </Reveal>
              </div>
              <div className="md:col-span-8">
                <Reveal delay={120}>
                  <div className="rounded-[2rem] bg-white border border-gray-100 p-6 md:p-8 shadow-sm">
                    <p className="text-gray-700 leading-relaxed">
                      {summary}
                    </p>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {sections.map((section, index) => (
          <section key={section.title} className={`py-16 md:py-24 ${index % 2 === 0 ? 'bg-white' : 'bg-brand-light/30'}`}>
            <div className="container mx-auto px-6 max-w-7xl">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
                <div className="md:col-span-4">
                  <Reveal>
                    <p className="text-sm font-medium text-gray-500 uppercase tracking-widest mb-4">
                      {String(index + 1).padStart(2, '0')}
                    </p>
                  </Reveal>
                  <Reveal delay={80}>
                    <h2 className="text-3xl md:text-4xl font-medium text-[#1a36e8] tracking-tight">
                      {section.title}
                    </h2>
                  </Reveal>
                </div>
                <div className="md:col-span-8">
                  <Reveal delay={120}>
                    <div className="space-y-5 text-gray-600 leading-relaxed">
                      {section.body}
                    </div>
                  </Reveal>
                </div>
              </div>
            </div>
          </section>
        ))}

        {faqs.length ? (
          <section className="py-16 md:py-24 bg-white">
            <div className="container mx-auto px-6 max-w-7xl">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
                <div className="md:col-span-4">
                  <p className="text-sm font-medium text-gray-500 uppercase tracking-widest mb-4">FAQ</p>
                  <h2 className="text-3xl md:text-4xl font-medium text-[#1a36e8] tracking-tight">
                    Common questions
                  </h2>
                </div>
                <div className="md:col-span-8 space-y-4">
                  {faqs.map((faq) => (
                    <div key={faq.question} className="rounded-2xl border border-gray-100 bg-brand-light/30 p-6 shadow-sm">
                      <h3 className="text-lg font-medium text-gray-900">{faq.question}</h3>
                      <p className="mt-3 text-gray-600 leading-relaxed">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        ) : null}

        <section className="py-16 md:py-24 bg-brand-light/30">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="rounded-[2rem] bg-white border border-gray-100 p-8 md:p-10 shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8">
                  <p className="text-sm font-medium text-gray-500 uppercase tracking-widest mb-3">RELATED</p>
                  <h2 className="text-3xl md:text-4xl font-medium text-[#1a36e8] tracking-tight">
                    Helpful next steps
                  </h2>
                </div>
                <div className="lg:col-span-4 flex flex-wrap gap-3">
                  {relatedLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="inline-flex items-center justify-center rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:border-[#1a36e8]/25 hover:text-[#1a36e8]"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-6 max-w-7xl text-center">
            <p className="text-sm font-medium text-gray-500 uppercase tracking-widest mb-4">
              APPOINTMENT
            </p>
            <h2 className="text-3xl md:text-4xl font-medium text-[#1a36e8] tracking-tight">
              Discuss your orthopedic concern
            </h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto leading-relaxed">
              For verified contact and location details, visit the contact page or use the phone number already published on the site.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="inline-flex items-center justify-center rounded-full bg-black px-6 py-3 text-sm font-medium text-white hover:bg-neutral-800 transition-colors">
                Contact Page
              </Link>
              <a href="tel:+9779866366061" className="inline-flex items-center justify-center rounded-full border border-gray-200 bg-white px-6 py-3 text-sm font-medium text-gray-700 transition-colors hover:border-[#1a36e8]/25 hover:text-[#1a36e8]">
                Call +977 9866366061
              </a>
            </div>
          </div>
        </section>
      </main>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: breadcrumbItems,
          }),
        }}
      />
      {faqs.length ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: faq.answer,
                },
              })),
            }),
          }}
        />
      ) : null}
      <Footer />
    </div>
  );
}
