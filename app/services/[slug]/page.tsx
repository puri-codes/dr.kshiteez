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
import { services } from '../../../lib/content/services';
import { conditions } from '../../../lib/content/conditions';
import { symptoms } from '../../../lib/content/symptoms';
import { Label } from '../../../components/Label';

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(services).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services[slug];
  if (!service) return { title: 'Service Not Found' };

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `https://kshiteezpuri.com.np/services/${slug}` },
    twitter: { card: 'summary_large_image', images: ['/opengraph-image'] },
    openGraph: {
      images: ['/opengraph-image'],
      title: service.metaTitle,
      description: service.metaDescription,
    },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services[slug];
  if (!service) notFound();

  return (
    <div className="min-h-screen bg-white text-[#171717] font-sans selection:bg-[#1a36e8] selection:text-white">
      <Navbar />

      <main id="main-content" className="pt-32">
        {/* Breadcrumb */}
        <div className="container mx-auto px-6 max-w-7xl mb-8">
          <nav className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-gray-500">
            <Link href="/" className="hover:text-[#1a36e8] transition-colors">Home</Link>
            <span>/</span>
            <Link href="/services" className="hover:text-[#1a36e8] transition-colors">Services</Link>
            <span>/</span>
            <span className="text-[#1a36e8] truncate max-w-[300px]">{service.title}</span>
          </nav>
        </div>

        {/* Hero */}
        <section className="py-8 md:py-16 bg-white">
          <div className="container mx-auto px-6 max-w-4xl">
            <Reveal>
              <Label className="mb-4">Services</Label>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-medium text-[#1a36e8] tracking-tight leading-tight">
                {service.h1}
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-6 text-lg text-gray-600 leading-relaxed">
                {service.summary}
              </p>
            </Reveal>
          </div>
        </section>

        {/* Intro Paragraphs */}
        <section className="py-8 bg-white">
          <div className="container mx-auto px-6 max-w-4xl">
            <div className="space-y-4 text-gray-600 leading-relaxed">
              {service.introParagraphs.map((para, i) => (
                <Reveal key={i} delay={200 + i * 50}>
                  <p>{para}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Content Sections */}
        <section className="py-12 md:py-16 bg-brand-light">
          <div className="container mx-auto px-6 max-w-4xl space-y-12">
            {service.sections.map((section, i) => (
              <Reveal key={i} delay={100 + i * 80}>
                <div>
                  <h2 className="text-2xl sm:text-3xl text-[#1a36e8] tracking-tight mb-6 border-b border-gray-200 pb-3">
                    {section.heading}
                  </h2>
                  <div className="space-y-4 text-gray-600 leading-relaxed">
                    {section.content.map((para, j) => (
                      <p key={j}>{para}</p>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Treatment Options & Recovery */}
        <section className="py-12 md:py-16 bg-white">
          <div className="container mx-auto px-6 max-w-4xl">
            <Reveal>
              <h2 className="text-2xl sm:text-3xl text-[#1a36e8] tracking-tight mb-8 border-b border-gray-200 pb-3">
                Treatment & Recovery Overview
              </h2>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Reveal delay={100}>
                <div className="bg-brand-light rounded-md p-6 border border-gray-100">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Treatment Options</h3>
                  <ul className="space-y-2">
                    {service.treatments.map((t, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                        <span className="text-[#1a36e8] mt-1 flex-shrink-0">•</span>
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
              <Reveal delay={200}>
                <div className="bg-brand-light rounded-md p-6 border border-gray-100">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Recovery Outlook</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{service.recovery}</p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Benefits & Risks */}
        <section className="py-12 md:py-16 bg-brand-light">
          <div className="container mx-auto px-6 max-w-4xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Reveal delay={100}>
                <div className="bg-white rounded-md p-6 border border-gray-100">
                  <h3 className="text-lg font-medium text-green-700 mb-4">Benefits</h3>
                  <ul className="space-y-2">
                    {service.benefits.map((b, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                        <span className="text-green-500 mt-1 flex-shrink-0">✓</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
              <Reveal delay={200}>
                <div className="bg-white rounded-md p-6 border border-gray-100">
                  <h3 className="text-lg font-medium text-amber-700 mb-4">Risks & Considerations</h3>
                  <ul className="space-y-2">
                    {service.risks.map((r, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                        <span className="text-amber-500 mt-1 flex-shrink-0">•</span>
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Alternatives */}
        <section className="py-12 md:py-16 bg-white">
          <div className="container mx-auto px-6 max-w-4xl">
            <Reveal>
              <h2 className="text-2xl sm:text-3xl text-[#1a36e8] tracking-tight mb-6 border-b border-gray-200 pb-3">
                Alternative Treatments
              </h2>
              <p className="text-gray-600 mb-6">
                Surgery is not always the first option. Depending on your specific condition, these alternatives may be appropriate:
              </p>
              <div className="flex flex-wrap gap-3">
                {service.alternatives.map((alt, i) => (
                  <span key={i} className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm text-gray-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1a36e8]" />
                    {alt}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Related Links */}
        <section className="py-12 md:py-16 bg-brand-light">
          <div className="container mx-auto px-6 max-w-4xl">
            <Reveal>
              <h2 className="text-2xl sm:text-3xl text-[#1a36e8] tracking-tight mb-6 border-b border-gray-200 pb-3">
                Related Information
              </h2>
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {service.relatedServices.length > 0 && (
                <Reveal delay={100}>
                  <div className="bg-white rounded-md p-5 border border-gray-100">
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-3">Related Services</h3>
                    <ul className="space-y-2">
                      {service.relatedServices.map((s) => {
                        const servicePage = services[s];
                        return servicePage ? (
                          <li key={s}>
                            <Link href={`/services/${s}`} className="text-sm text-[#1a36e8] hover:underline">
                              {servicePage.title}
                            </Link>
                          </li>
                        ) : null;
                      })}
                    </ul>
                  </div>
                </Reveal>
              )}
              {service.relatedConditions.length > 0 && (
                <Reveal delay={150}>
                  <div className="bg-white rounded-md p-5 border border-gray-100">
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-3">Related Conditions</h3>
                    <ul className="space-y-2">
                      {service.relatedConditions.map((c) => (
                        <li key={c}>
                          {conditions[c] ? (
                            <Link href={`/conditions/${c}`} className="text-sm text-[#1a36e8] hover:underline capitalize">
                              {c.replace(/-/g, ' ')}
                            </Link>
                          ) : (
                            <span className="text-sm text-gray-600 capitalize">{c.replace(/-/g, ' ')}</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              )}
              {service.symptoms.length > 0 && (
                <Reveal delay={200}>
                  <div className="bg-white rounded-md p-5 border border-gray-100">
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-3">Common Symptoms</h3>
                    <ul className="space-y-2">
                      {service.symptoms.map((s) => (
                        <li key={s}>
                          {symptoms[s] ? (
                            <Link href={`/symptoms/${s}`} className="text-sm text-[#1a36e8] hover:underline capitalize">
                              {s.replace(/-/g, ' ')}
                            </Link>
                          ) : (
                            <span className="text-sm text-gray-600 capitalize">{s.replace(/-/g, ' ')}</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              )}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-12 md:py-16 bg-white">
          <div className="container mx-auto px-6 max-w-4xl">
            <Reveal>
              <h2 className="text-2xl sm:text-3xl text-[#1a36e8] tracking-tight mb-8 border-b border-gray-200 pb-3">
                Frequently Asked Questions
              </h2>
            </Reveal>
            <div className="space-y-4">
              {service.faqs.map((faq, i) => (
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

        {/* CTA */}
        <RelatedLinks links={buildRelated('service', slug, service)} />

        <section className="py-16 md:py-24 bg-brand-light">
          <div className="container mx-auto px-6 max-w-4xl text-center">
            <Reveal>
              <h2 className="text-3xl md:text-4xl text-[#1a36e8] tracking-tight mb-4">
                Take the Next Step
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8 max-w-2xl mx-auto">
                {service.ctaText}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-neutral-800 hover:scale-105"
                >
                  Book a Consultation
                  <span className="h-2 w-2 rounded-full bg-white transition-transform duration-300 group-hover:scale-150" />
                </Link>
                <a
                  href="tel:+9779866366061"
                  className="inline-flex items-center justify-center rounded-full border border-gray-200 bg-white px-6 py-3 text-sm font-medium text-gray-700 transition-colors hover:border-[#1a36e8]/25 hover:text-[#1a36e8]"
                >
                  Call +977 9866366061
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>


      <JsonLd
        data={[
          breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }, { name: service.title, path: `/services/${slug}` }]),
          medicalPageLd({ path: `/services/${slug}`, name: service.h1, description: service.metaDescription, about: service.title }),
          faqLd(service.faqs),
        ]}
      />
      <Footer />
    </div>
  );
}
