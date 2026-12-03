import type { Metadata } from 'next';
import React from 'react';
import { Navbar } from '../../components/Navbar';
import { Footer } from '../../components/Footer';
import { Reveal } from '../../components/Reveal';
import Link from 'next/link';
import { recovery } from '../../lib/content/recovery';
import { Label } from '../../components/Label';

export const metadata: Metadata = {
  title: 'Recovery Guides | Dr. Kshiteez Puri Nepal',
  description: 'Comprehensive recovery guides for orthopedic procedures including knee replacement, arthroscopy, ACL reconstruction, and fracture recovery from Dr. Kshiteez Puri.',
  openGraph: {
    title: 'Recovery Guides | Dr. Kshiteez Puri Nepal',
    description: 'Expert recovery guides for orthopedic surgery and rehabilitation.',
  },
  alternates: {
    canonical: 'https://kshiteezpuri.com.np/recovery',
  },
};

export default function RecoveryPage() {
  const entries = Object.values(recovery);
  return (
    <div className="min-h-screen bg-white text-[#171717] font-sans selection:bg-[#1a36e8] selection:text-white">
      <Navbar />
      <main id="main-content" className="pt-32">
        <section className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="text-center max-w-4xl mx-auto mb-16">
              <Reveal>
                <Label className="mb-4">PATIENT RECOVERY GUIDES</Label>
              </Reveal>
              <Reveal delay={100}>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium text-[#1a36e8] tracking-tight">Recovery & Rehabilitation</h1>
              </Reveal>
              <Reveal delay={200}>
                <p className="mt-6 text-gray-600 max-w-3xl mx-auto">Evidence-based recovery guides to help you understand what to expect after orthopedic surgery and how to optimize your healing.</p>
              </Reveal>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {entries.map((r, i) => (
                <Reveal key={i} delay={100 + i * 50}>
                  <Link href={`/recovery/${r.slug}`} className="block h-full">
                    <div className="bg-white rounded-md p-6 border border-gray-100 hover:shadow-md hover:border-[#1a36e8]/20 transition-all h-full">
                      <h2 className="text-lg font-medium text-gray-900 mb-3">{r.title}</h2>
                      <p className="text-sm text-gray-500 leading-relaxed line-clamp-3">{r.summary}</p>
                      <span className="inline-flex items-center gap-1 mt-3 text-sm font-semibold text-[#1a36e8] hover:gap-2 transition-all">Read guide &rarr;</span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
