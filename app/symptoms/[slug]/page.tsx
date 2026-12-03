import type { Metadata } from 'next';
import React from 'react';
import { notFound } from 'next/navigation';
import { Navbar } from '../../../components/Navbar';
import { Footer } from '../../../components/Footer';
import { Reveal } from '../../../components/Reveal';
import Link from 'next/link';
import { JsonLd } from '../../../components/JsonLd';
import { breadcrumbLd, faqLd, medicalPageLd } from '../../../lib/seo';
import { symptoms } from '../../../lib/content/symptoms';
import { services } from '../../../lib/content/services';
import { conditions } from '../../../lib/content/conditions';
import { Label } from '../../../components/Label';

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(symptoms).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const symptom = symptoms[slug];
  if (!symptom) return { title: 'Symptom Not Found' };
  return {
    title: symptom.metaTitle,
    description: symptom.metaDescription,
    alternates: { canonical: `https://kshiteezpuri.com.np/symptoms/${slug}` },
    twitter: { card: 'summary_large_image', images: ['/opengraph-image'] },
    openGraph: {
      images: ['/opengraph-image'], title: symptom.metaTitle, description: symptom.metaDescription },
  };
}

export default async function SymptomPage({ params }: Props) {
  const { slug } = await params;
  const symptom = symptoms[slug];
  if (!symptom) notFound();

  return (
    <div className="min-h-screen bg-white text-[#171717] font-sans selection:bg-[#1a36e8] selection:text-white">
      <Navbar />
      <main id="main-content" className="pt-32">
        <div className="container mx-auto px-6 max-w-7xl mb-8">
          <nav className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-gray-500">
            <Link href="/" className="hover:text-[#1a36e8] transition-colors">Home</Link>
            <span>/</span>
            <Link href="/symptoms" className="hover:text-[#1a36e8] transition-colors">Symptoms</Link>
            <span>/</span>
            <span className="text-[#1a36e8] truncate max-w-[300px]">{symptom.title}</span>
          </nav>
        </div>

        <section className="py-8 md:py-16 bg-white">
          <div className="container mx-auto px-6 max-w-4xl">
            <Reveal>
              <Label className="mb-4">Symptoms</Label>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-medium text-[#1a36e8] tracking-tight leading-tight">{symptom.h1}</h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-6 text-lg text-gray-600 leading-relaxed">{symptom.summary}</p>
            </Reveal>
          </div>
        </section>

        <section className="py-8 bg-white">
          <div className="container mx-auto px-6 max-w-4xl space-y-4 text-gray-600 leading-relaxed">
            {symptom.introParagraphs.map((p, i) => (<Reveal key={i} delay={200 + i * 50}><p>{p}</p></Reveal>))}
          </div>
        </section>

        <section className="py-12 md:py-16 bg-brand-light">
          <div className="container mx-auto px-6 max-w-4xl space-y-12">
            {symptom.sections.map((section, i) => (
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
              <h2 className="text-2xl sm:text-3xl text-[#1a36e8] tracking-tight mb-6 border-b border-gray-200 pb-3">Possible Causes</h2>
            </Reveal>
            <div className="flex flex-wrap gap-3">
              {symptom.possibleCauses.map((c, i) => (
                <span key={i} className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm text-gray-600">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1a36e8]" />{c}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-brand-light">
          <div className="container mx-auto px-6 max-w-4xl">
            <Reveal>
              <h2 className="text-2xl sm:text-3xl text-[#1a36e8] tracking-tight mb-6 border-b border-gray-200 pb-3">When to See a Doctor</h2>
            </Reveal>
            <div className="bg-white rounded-md p-6 border border-amber-100">
              <ul className="space-y-3">
                {symptom.whenToSeeDoctor.map((w, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-amber-500 mt-1 flex-shrink-0">⚠</span>
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-white">
          <div className="container mx-auto px-6 max-w-4xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {symptom.relatedServices.length > 0 && (
                <Reveal delay={100}>
                  <div className="bg-brand-light rounded-md p-5 border border-gray-100">
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-3">Related Services</h3>
                    <ul className="space-y-2">
                      {symptom.relatedServices.map((s) => {
                        const svc = services[s];
                        return svc ? (<li key={s}><Link href={`/services/${s}`} className="text-sm text-[#1a36e8] hover:underline">{svc.title}</Link></li>) : null;
                      })}
                    </ul>
                  </div>
                </Reveal>
              )}
              {symptom.relatedConditions.length > 0 && (
                <Reveal delay={150}>
                  <div className="bg-brand-light rounded-md p-5 border border-gray-100">
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-3">Related Conditions</h3>
                    <ul className="space-y-2">
                      {symptom.relatedConditions.map((c) => {
                        const cond = conditions[c];
                        return cond ? (<li key={c}><Link href={`/conditions/${c}`} className="text-sm text-[#1a36e8] hover:underline">{cond.title}</Link></li>) : null;
                      })}
                    </ul>
                  </div>
                </Reveal>
              )}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-brand-light">
          <div className="container mx-auto px-6 max-w-4xl text-center">
            <Reveal>
              <h2 className="text-3xl md:text-4xl text-[#1a36e8] tracking-tight mb-4">Not sure what is causing your symptoms?</h2>
              <p className="text-gray-600 max-w-2xl mx-auto mb-8">{symptom.ctaText}</p>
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
          breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Symptoms', path: '/symptoms' }, { name: symptom.title, path: `/symptoms/${slug}` }]),
          medicalPageLd({ path: `/symptoms/${slug}`, name: symptom.h1, description: symptom.metaDescription, about: symptom.title }),
          faqLd(symptom.faqs),
        ]}
      />
      <Footer />
    </div>
  );
}
