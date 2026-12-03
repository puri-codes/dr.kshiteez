import type { Metadata } from 'next';
import React from 'react';
import { Navbar } from '../../components/Navbar';
import { Footer } from '../../components/Footer';
import { Contact } from '../../components/Contact';
import { JsonLd } from '../../components/JsonLd';
import { breadcrumbLd, pageLd } from '../../lib/seo';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Book an appointment with Dr. Kshiteez Puri in Bharatpur, Chitwan. Call +977 9866366061 or email kshiteez_puri@outlook.com.',
  twitter: { card: 'summary_large_image', images: ['/opengraph-image'] },
  openGraph: {
    images: ['/opengraph-image'],
    title: 'Contact | Dr. Kshiteez Puri',
    description: 'Book an appointment with Dr. Kshiteez Puri in Bharatpur, Chitwan. Call +977 9866366061 or email kshiteez_puri@outlook.com.',
  },
  alternates: {
    canonical: 'https://kshiteezpuri.com.np/contact',
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white text-[#171717] font-sans selection:bg-[#1a36e8] selection:text-white">
      <Navbar />
      <main id="main-content" className="pt-32">
        <Contact headingLevel="h1" />
      </main>

      {/* Contact Info Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="rounded-md border border-gray-100 bg-brand-light p-8 text-center">
              <div className="w-12 h-12 rounded-full bg-[#1a36e8]/10 flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-[#1a36e8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Phone</h3>
              <a href="tel:+9779866366061" className="text-[#1a36e8] hover:underline font-medium">
                +977 9866366061
              </a>
            </div>

            <div className="rounded-md border border-gray-100 bg-brand-light p-8 text-center">
              <div className="w-12 h-12 rounded-full bg-[#1a36e8]/10 flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-[#1a36e8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Email</h3>
              <a href="mailto:kshiteez_puri@outlook.com" className="text-[#1a36e8] hover:underline font-medium break-all">
                kshiteez_puri@outlook.com
              </a>
            </div>

            <div className="rounded-md border border-gray-100 bg-brand-light p-8 text-center">
              <div className="w-12 h-12 rounded-full bg-[#1a36e8]/10 flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-[#1a36e8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Location</h3>
              <p className="text-gray-600">
                Bharatpur 44200, Chitwan, Nepal
              </p>
            </div>
          </div>
        </div>
      </section>

      <JsonLd
        data={[
          breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }]),
          pageLd({ kind: 'ContactPage', path: '/contact', name: 'Contact', description: 'Book an appointment with Dr. Kshiteez Puri in Bharatpur, Chitwan.' }),
        ]}
      />

      <Footer />
    </div>
  );
}
