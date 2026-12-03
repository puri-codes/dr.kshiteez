import type { Metadata } from 'next';
import React from 'react';
import { Navbar } from '../../components/Navbar';
import { Footer } from '../../components/Footer';
import { Reveal } from '../../components/Reveal';
import Link from 'next/link';
import { symptoms } from '../../lib/content/symptoms';
import { Label } from '../../components/Label';
import { JsonLd } from '../../components/JsonLd';
import { breadcrumbLd, pageLd } from '../../lib/seo';
import { symptoms as ldSource } from '../../lib/content/symptoms';

export const metadata: Metadata = {
  title: 'Symptoms',
  description: 'Common orthopedic symptoms such as knee, hip, shoulder and back pain, and when it is time to see a doctor.',
  twitter: { card: 'summary_large_image', images: ['/opengraph-image'] },
  openGraph: {
    images: ['/opengraph-image'],
    title: 'Symptoms | Dr. Kshiteez Puri',
    description: 'Common orthopedic symptoms such as knee, hip, shoulder and back pain, and when it is time to see a doctor.',
  },
  alternates: {
    canonical: 'https://kshiteezpuri.com.np/symptoms',
  },
};

export default function SymptomsPage() {
  const entries = Object.values(symptoms);
  return (
    <div className="min-h-screen bg-white text-[#171717] font-sans selection:bg-[#1a36e8] selection:text-white">
      <Navbar />
      <main id="main-content" className="pt-32">
        <section className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="text-center max-w-4xl mx-auto mb-16">
              <Reveal>
                <Label className="mb-4">Symptoms</Label>
              </Reveal>
              <Reveal delay={100}>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium text-[#1a36e8] tracking-tight">Common Orthopedic Symptoms</h1>
              </Reveal>
              <Reveal delay={200}>
                <p className="mt-6 text-gray-600 max-w-3xl mx-auto">Understand what your symptoms might mean and when to seek medical advice. This guide provides general information and should not replace professional medical evaluation.</p>
              </Reveal>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {entries.map((s, i) => (
                <Reveal key={i} delay={100 + i * 50}>
                  <Link href={`/symptoms/${s.slug}`} className="block h-full">
                    <div className="bg-white rounded-md p-6 border border-gray-100 hover:shadow-md hover:border-[#1a36e8]/20 transition-all h-full">
                      <h2 className="text-lg font-medium text-gray-900 mb-3 capitalize">{s.title}</h2>
                      <p className="text-sm text-gray-500 leading-relaxed line-clamp-3">{s.summary}</p>
                      <span className="inline-flex items-center gap-1 mt-3 text-sm font-semibold text-[#1a36e8] hover:gap-2 transition-all">Learn more &rarr;</span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>
      <JsonLd
        data={[
          breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Symptoms', path: '/symptoms' }]),
          pageLd({ kind: 'CollectionPage', path: '/symptoms', name: 'Symptoms', description: 'Joint and bone symptoms, their causes and when to see a doctor.', items: Object.entries(ldSource).map(([slug, p]) => ({ name: p.title, path: `/symptoms/${slug}` })) }),
        ]}
      />

      <Footer />
    </div>
  );
}
