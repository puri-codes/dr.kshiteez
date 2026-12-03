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
import { conditions } from '../../../lib/content/conditions';
import { services } from '../../../lib/content/services';
import { symptoms } from '../../../lib/content/symptoms';
import { Label } from '../../../components/Label';

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(conditions).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const condition = conditions[slug];
  if (!condition) return { title: 'Condition Not Found' };
  return {
    title: condition.metaTitle,
    description: condition.metaDescription,
    alternates: { canonical: `https://kshiteezpuri.com.np/conditions/${slug}` },
    twitter: { card: 'summary_large_image', images: ['/opengraph-image'] },
    openGraph: {
      images: ['/opengraph-image'], title: condition.metaTitle, description: condition.metaDescription },
  };
}

export default async function ConditionPage({ params }: Props) {
  const { slug } = await params;
  const condition = conditions[slug];
  if (!condition) notFound();

  return (
    <div className="min-h-screen bg-white text-[#171717] font-sans selection:bg-[#1a36e8] selection:text-white">
      <Navbar />
      <main id="main-content" className="pt-32">
        <div className="container mx-auto px-6 max-w-7xl mb-8">
          <nav className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-gray-500">
            <Link href="/" className="hover:text-[#1a36e8] transition-colors">Home</Link>
            <span>/</span>
            <Link href="/conditions" className="hover:text-[#1a36e8] transition-colors">Conditions</Link>
            <span>/</span>
            <span className="text-[#1a36e8] truncate max-w-[300px]">{condition.title}</span>
          </nav>
        </div>

        <section className="py-8 md:py-16 bg-white">
          <div className="container mx-auto px-6 max-w-4xl">
            <Reveal>
              <Label className="mb-4">Conditions</Label>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-medium text-[#1a36e8] tracking-tight leading-tight">{condition.h1}</h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-6 text-lg text-gray-600 leading-relaxed">{condition.summary}</p>
            </Reveal>
          </div>
        </section>

        <section className="py-8 bg-white">
          <div className="container mx-auto px-6 max-w-4xl space-y-4 text-gray-600 leading-relaxed">
            {condition.introParagraphs.map((p, i) => (
              <Reveal key={i} delay={200 + i * 50}><p>{p}</p></Reveal>
            ))}
          </div>
        </section>

        <section className="py-12 md:py-16 bg-brand-light">
          <div className="container mx-auto px-6 max-w-4xl space-y-12">
            {condition.sections.map((section, i) => (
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
            <Reveal>
              <h2 className="text-2xl sm:text-3xl text-[#1a36e8] tracking-tight mb-6 border-b border-gray-200 pb-3">Treatment Options</h2>
            </Reveal>
            <div className="flex flex-wrap gap-3">
              {condition.treatments.map((t, i) => (
                <span key={i} className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm text-gray-600">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1a36e8]" />{t}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-brand-light">
          <div className="container mx-auto px-6 max-w-4xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {condition.relatedServices.length > 0 && (
                <Reveal delay={100}>
                  <div className="bg-white rounded-md p-5 border border-gray-100">
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-3">Related Services</h3>
                    <ul className="space-y-2">
                      {condition.relatedServices.map((s) => {
                        const svc = services[s];
                        return svc ? (
                          <li key={s}><Link href={`/services/${s}`} className="text-sm text-[#1a36e8] hover:underline">{svc.title}</Link></li>
                        ) : null;
                      })}
                    </ul>
                  </div>
                </Reveal>
              )}
              {condition.relatedSymptoms.length > 0 && (
                <Reveal delay={150}>
                  <div className="bg-white rounded-md p-5 border border-gray-100">
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-3">Common Symptoms</h3>
                    <ul className="space-y-2">
                      {condition.relatedSymptoms.map((s) => (
                        <li key={s}>{symptoms[s] ? <Link href={`/symptoms/${s}`} className="text-sm text-[#1a36e8] hover:underline capitalize">{s.replace(/-/g, ' ')}</Link> : <span className="text-sm text-gray-600 capitalize">{s.replace(/-/g, ' ')}</span>}</li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              )}
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-white">
          <div className="container mx-auto px-6 max-w-4xl">
            <Reveal>
              <h2 className="text-2xl sm:text-3xl text-[#1a36e8] tracking-tight mb-8 border-b border-gray-200 pb-3">Frequently Asked Questions</h2>
            </Reveal>
            <div className="space-y-4">
              {condition.faqs.map((faq, i) => (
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

        <RelatedLinks links={buildRelated('condition', slug, condition)} />

        <section className="py-16 md:py-24 bg-brand-light">
          <div className="container mx-auto px-6 max-w-4xl text-center">
            <Reveal>
              <h2 className="text-3xl md:text-4xl text-[#1a36e8] tracking-tight mb-4">Take the Next Step</h2>
              <p className="text-gray-600 max-w-2xl mx-auto mb-8">{condition.ctaText}</p>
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
          breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Conditions', path: '/conditions' }, { name: condition.title, path: `/conditions/${slug}` }]),
          medicalPageLd({ path: `/conditions/${slug}`, name: condition.h1, description: condition.metaDescription, about: condition.title }),
          faqLd(condition.faqs),
        ]}
      />
      <Footer />
    </div>
  );
}
