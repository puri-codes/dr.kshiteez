import type { Metadata } from 'next';
import React from 'react';
import { notFound } from 'next/navigation';
import { Navbar } from '../../../components/Navbar';
import { Footer } from '../../../components/Footer';
import { Reveal } from '../../../components/Reveal';
import Link from 'next/link';
import { JsonLd } from '../../../components/JsonLd';
import { RelatedLinks, buildRelated } from '../../../components/RelatedLinks';
import { breadcrumbLd, faqLd, medicalPageLd } from '../../../lib/seo';
import { recovery } from '../../../lib/content/recovery';
import { services } from '../../../lib/content/services';
import { Label } from '../../../components/Label';

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(recovery).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = recovery[slug];
  if (!page) return { title: 'Recovery Guide Not Found' };
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: `https://kshiteezpuri.com.np/recovery/${slug}` },
    twitter: { card: 'summary_large_image', images: ['/opengraph-image'] },
    openGraph: {
      images: ['/opengraph-image'], title: page.metaTitle, description: page.metaDescription },
  };
}

export default async function RecoveryDetailPage({ params }: Props) {
  const { slug } = await params;
  const page = recovery[slug];
  if (!page) notFound();

  return (
    <div className="min-h-screen bg-white text-[#171717] font-sans selection:bg-[#1a36e8] selection:text-white">
      <Navbar />
      <main id="main-content" className="pt-32">
        <div className="container mx-auto px-6 max-w-7xl mb-8">
          <nav className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-gray-500">
            <Link href="/" className="hover:text-[#1a36e8] transition-colors">Home</Link>
            <span>/</span>
            <Link href="/recovery" className="hover:text-[#1a36e8] transition-colors">Recovery</Link>
            <span>/</span>
            <span className="text-[#1a36e8] truncate max-w-[300px]">{page.title}</span>
          </nav>
        </div>

        <section className="py-8 md:py-16 bg-white">
          <div className="container mx-auto px-6 max-w-4xl">
            <Reveal><Label className="mb-4">Recovery</Label></Reveal>
            <Reveal delay={100}><h1 className="text-4xl sm:text-5xl md:text-6xl font-medium text-[#1a36e8] tracking-tight leading-tight">{page.h1}</h1></Reveal>
            <Reveal delay={200}><p className="mt-6 text-lg text-gray-600 leading-relaxed">{page.summary}</p></Reveal>
          </div>
        </section>

        <section className="py-8 bg-white">
          <div className="container mx-auto px-6 max-w-4xl space-y-4 text-gray-600 leading-relaxed">
            {page.introParagraphs.map((p, i) => (<Reveal key={i} delay={200 + i * 50}><p>{p}</p></Reveal>))}
          </div>
        </section>

        <section className="py-12 md:py-16 bg-brand-light">
          <div className="container mx-auto px-6 max-w-4xl space-y-12">
            {page.sections.map((section, i) => (
              <Reveal key={i} delay={100 + i * 80}>
                <div>
                  <h2 className="text-2xl sm:text-3xl text-[#1a36e8] tracking-tight mb-6 border-b border-gray-200 pb-3">{section.heading}</h2>
                  <div className="space-y-4 text-gray-600 leading-relaxed">
                    {section.content.map((para, j) => (<p key={j}>{para}</p>))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="py-12 md:py-16 bg-white">
          <div className="container mx-auto px-6 max-w-4xl">
            <Reveal><h2 className="text-2xl sm:text-3xl text-[#1a36e8] tracking-tight mb-8 border-b border-gray-200 pb-3">Recovery Timeline</h2></Reveal>
            <div className="space-y-6">
              {page.timeline.map((phase, i) => (
                <Reveal key={i} delay={50 + i * 50}>
                  <div className="bg-brand-light rounded-md p-6 border border-gray-100">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <h3 className="text-lg font-medium text-[#1a36e8]">{phase.phase}</h3>
                      <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider bg-white px-3 py-1 rounded-full">{phase.duration}</span>
                    </div>
                    <ul className="space-y-1">
                      {phase.activities.map((a, j) => (
                        <li key={j} className="text-sm text-gray-600 flex items-start gap-2">
                          <span className="text-[#1a36e8] mt-1 flex-shrink-0">•</span>
                          <span>{a}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-brand-light">
          <div className="container mx-auto px-6 max-w-4xl">
            <Reveal><h2 className="text-2xl sm:text-3xl text-[#1a36e8] tracking-tight mb-6 border-b border-gray-200 pb-3">Recovery Tips</h2></Reveal>
            <div className="bg-white rounded-md p-6 border border-gray-100">
              <ul className="space-y-3">
                {page.tips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-green-500 mt-1 flex-shrink-0">✓</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-white">
          <div className="container mx-auto px-6 max-w-4xl">
            <Reveal><h2 className="text-2xl sm:text-3xl text-[#1a36e8] tracking-tight mb-8 border-b border-gray-200 pb-3">Frequently Asked Questions</h2></Reveal>
            <div className="space-y-4">
              {page.faqs.map((faq, i) => (
                <Reveal key={i} delay={50 + i * 50}>
                  <div className="bg-brand-light rounded-md p-6 border border-gray-100">
                    <h3 className="text-base font-medium text-gray-900 mb-2">{faq.q}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{faq.a}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <RelatedLinks links={buildRelated('recovery', slug, page)} />

        <section className="py-16 md:py-24 bg-brand-light">
          <div className="container mx-auto px-6 max-w-4xl text-center">
            <Reveal>
              <h2 className="text-3xl md:text-4xl text-[#1a36e8] tracking-tight mb-4">Need Personalized Guidance?</h2>
              <p className="text-gray-600 max-w-2xl mx-auto mb-8">{page.ctaText}</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="group inline-flex items-center justify-center gap-3 rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-neutral-800 hover:scale-105">
                  Book a Consultation
                  <span className="h-2 w-2 rounded-full bg-white transition-transform duration-300 group-hover:scale-150" />
                </Link>
                <a href="tel:+9779866366061" className="inline-flex items-center justify-center rounded-full border border-gray-200 bg-white px-6 py-3 text-sm font-medium text-gray-700 transition-colors hover:border-[#1a36e8]/25 hover:text-[#1a36e8]">Call +977 9866366061</a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <JsonLd
        data={[
          breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Recovery', path: '/recovery' }, { name: page.title, path: `/recovery/${slug}` }]),
          medicalPageLd({ path: `/recovery/${slug}`, name: page.h1, description: page.metaDescription, about: page.title }),
          faqLd(page.faqs),
        ]}
      />
      <Footer />
    </div>
  );
}
