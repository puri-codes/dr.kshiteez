import type { Metadata } from 'next';
import React from 'react';
import { Navbar } from '../../components/Navbar';
import { Footer } from '../../components/Footer';
import { Work } from '../../components/Work';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Work & Projects | Dr. Kshiteez Puri',
  description:
    'Selected design and development projects by Dr. Kshiteez Puri, showcasing expertise in user-centric digital products bridging complex problems with elegant interface solutions.',
  twitter: { card: 'summary_large_image', images: ['/opengraph-image'] },
  openGraph: {
    images: ['/opengraph-image'],
    title: 'Work & Projects | Dr. Kshiteez Puri',
    description:
      'Selected design and development projects by Dr. Kshiteez Puri.',
  },
  robots: 'noindex, nofollow',
  alternates: {
    canonical: 'https://kshiteezpuri.com.np/work',
  },
};

export default function WorkPage() {
  return (
    <div className="min-h-screen bg-white text-[#171717] font-sans selection:bg-[#1a36e8] selection:text-white">
      <Navbar />

      <main id="main-content" className="pt-32">
        <Work />

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-brand-light">
          <div className="container mx-auto px-6 max-w-7xl text-center">
            <h2 className="text-3xl md:text-4xl text-[#1a36e8] tracking-tight mb-4">
              Have a project in mind?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto mb-8">
              Whether it is a medical website, a service platform, or a digital product, 
              thoughtful design and clean development make the difference.
            </p>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 bg-black text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-neutral-800 transition-all duration-300 hover:scale-105"
            >
              Get in Touch
              <span className="w-2 h-2 bg-white rounded-full group-hover:scale-150 transition-transform duration-300"></span>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
