import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Script from 'next/script';
import './globals.css';
import { AppShellGate } from '../components/AppShellGate';

const KEYWORDS = [
  'Dr. Kshiteez Puri',
  'Orthopedic Surgeon Nepal',
  'Best orthopedic surgeon in Nepal',
  'Orthopedic doctor Kathmandu',
  'Bone specialist Nepal',
  'Joint specialist Kathmandu',
  'Knee replacement Nepal',
  'Hip replacement Nepal',
  'Sports injury specialist Nepal',
  'Trauma surgeon Nepal',
  'Fracture treatment Nepal',
  'Arthritis treatment Nepal',
  'Back pain specialist Nepal',
  'Spine specialist Nepal',
  'Orthopedic consultation Kathmandu',
  'Knee pain treatment Nepal',
  'Back pain treatment Kathmandu',
  'Joint pain specialist Nepal',
  'Fracture treatment Kathmandu',
  'Sports injury treatment Nepal',
  'Shoulder pain treatment Nepal',
  'Neck pain specialist Kathmandu',
  'Orthopedic surgery Nepal',
  'Bone and joint care Nepal',
  'Best orthopedic surgeon in Kathmandu',
  'Orthopedic consultation in Nepal',
  'Knee replacement surgeon Nepal',
  'Bone specialist near me',
  'Sports injury doctor Kathmandu',
  'Fracture specialist Nepal',
  'Arthritis treatment specialist Nepal',
  'Back pain doctor Kathmandu',
  'Joint replacement surgeon Nepal',
  'Orthopedic clinic Kathmandu',
  'Doctor in Nepal',
  'Medical specialist Nepal',
  'Healthcare expert Nepal',
  'Medical consultation Nepal',
  'Online doctor consultation Nepal',
  'Nepal healthcare services',
  'Specialist doctor Kathmandu',
  'Doctor in Kathmandu',
  'Bone & Joint Specialist Nepal',
  'Knee Replacement Surgery Nepal',
  'Fracture Care Kathmandu',
  'Arthritis Treatment Nepal',
  'Back Pain Specialist Nepal',
];

export const metadata: Metadata = {
  metadataBase: new URL('https://kshiteezpuri.com.np'),
  title: {
    default: 'Dr. Kshiteez Puri — Orthopedic Surgeon Nepal | Bone & Joint Specialist',
    template: '%s | Dr. Kshiteez Puri',
  },
  description:
    'Dr. Kshiteez Puri — Orthopedic Surgeon in Nepal and Kathmandu. Bone & joint specialist offering knee replacement, hip replacement, sports injury treatment, fracture care, arthritis and back pain management. Consultations available in Kathmandu, Chitwan, and online across Nepal.',
  keywords: KEYWORDS,
  authors: [{ name: 'Dr. Kshiteez Puri' }],
  creator: 'Dr. Kshiteez Puri',
  publisher: 'Dr. Kshiteez Puri',
  formatDetection: {
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Dr. Kshiteez Puri — Orthopedic Surgeon Nepal',
    title: 'Dr. Kshiteez Puri — Orthopedic Surgeon Nepal | Bone & Joint Specialist',
    description:
      'Orthopedic Surgeon in Nepal. Knee replacement, hip replacement, sports injury treatment, fracture care, arthritis and back pain management.',
    url: 'https://kshiteezpuri.com.np',
    images: [
      {
        url: '/images/dr-kshiteez.png',
        width: 800,
        height: 400,
        alt: 'Dr. Kshiteez Puri — Orthopedic Surgeon Nepal',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dr. Kshiteez Puri — Orthopedic Surgeon Nepal',
    description:
      'Orthopedic Surgeon in Nepal specializing in knee replacement, hip replacement, sports injury treatment, fracture care, and arthritis management.',
    images: ['/images/dr-kshiteez.png'],
    creator: '@kshiteez7',
  },
  verification: {
    google: 'YOUR_GOOGLE_VERIFICATION_CODE',
  },

  other: {
    'geo.region': 'NP-3',
    'geo.placename': 'Chitwan',
    'geo.position': '27.6753;84.4325',
    'ICBM': '27.6753, 84.4325',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Google tag (gtag.js) */}
        <Script
          strategy="beforeInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-DJHEK6F34B"
        />
        <Script
          id="google-tag-config"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-DJHEK6F34B');
            `,
          }}
        />
        <Script
          strategy="beforeInteractive"
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5747270303666379"
          crossOrigin="anonymous"
        />
        <meta name="keywords" content={KEYWORDS.join(', ')} />
        <meta name="author" content="Dr. Kshiteez Puri" />
        <meta name="robots" content="index, follow" />
        <meta name="googlebot" content="index, follow, max-video-preview:-1, max-image-preview:large, max-snippet:-1" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/favicon.svg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-white text-[#171717] font-sans selection:bg-[#1a36e8] selection:text-white overflow-x-hidden pb-16 md:pb-0">
        <Script
          id="tailwind-config"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              tailwind.config = {
                theme: {
                  extend: {
                    colors: {
                      brand: {
                        blue: '#1a36e8',
                        dark: '#171717',
                        muted: '#666666',
                        light: '#f4f5f7'
                      }
                    },
                    fontFamily: {
                      sans: ['Inter', 'sans-serif'],
                    },
                    letterSpacing: {
                      tighter: '-0.04em',
                      tight: '-0.02em',
                    }
                  }
                }
              }
            `,
          }}
        />
        <Script src="https://cdn.tailwindcss.com" strategy="beforeInteractive" />

        {/* Organization Schema */}
        <Script
          id="organization-jsonld"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'MedicalBusiness',
              '@id': 'https://kshiteezpuri.com.np/#organization',
              name: 'Dr. Kshiteez Puri — Orthopedic Surgeon',
              url: 'https://kshiteezpuri.com.np',
              logo: 'https://kshiteezpuri.com.np/images/dr-kshiteez.png',
              image: 'https://kshiteezpuri.com.np/images/dr-kshiteez-puri.jpeg',
              description: 'Orthopedic Surgeon in Nepal providing knee replacement, sports injury treatment, fracture care, arthritis and back pain treatments.',
              telephone: '+9779866366061',
              email: 'kshiteez_puri@outlook.com',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Bharatpur 44200',
                addressLocality: 'Chitwan',
                addressRegion: 'Bagmati',
                addressCountry: 'NP',
              },
              geo: {
                '@type': 'GeoCoordinates',
                latitude: 27.6753,
                longitude: 84.4325,
              },
              sameAs: [
                'https://www.linkedin.com/in/dr-kshiteez-puri-9044a6251/',
                'https://www.instagram.com/kshiteez7/',
                'https://facebook.com/kshiteez2',
              ],
              serviceType: [
                'Knee replacement',
                'Hip replacement',
                'Sports injury treatment',
                'Fracture care',
                'Arthritis management',
                'Back pain treatment',
                'Spine care',
              ],
              areaServed: ['Kathmandu', 'Chitwan', 'Lalitpur', 'Pokhara', 'Nepal', 'Online'],
              hasMap: 'https://maps.app.goo.gl/ksx2PhYvu8b7TEay9',
              openingHours: 'Mo-Fr 09:00-17:00',
            }),
          }}
        />

        {/* WebSite Schema */}
        <Script
          id="website-jsonld"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              '@id': 'https://kshiteezpuri.com.np/#website',
              url: 'https://kshiteezpuri.com.np',
              name: 'Dr. Kshiteez Puri — Orthopedic Surgeon Nepal',
              description: 'Orthopedic Surgeon in Nepal. Knee replacement, hip replacement, sports injury treatment, fracture care, arthritis and back pain management.',
              publisher: {
                '@id': 'https://kshiteezpuri.com.np/#organization',
              },
              potentialAction: {
                '@type': 'SearchAction',
                target: {
                  '@type': 'EntryPoint',
                  urlTemplate: 'https://kshiteezpuri.com.np/search?q={search_term_string}',
                },
                'query-input': 'required name=search_term_string',
              },
            }),
          }}
        />

        {/* LocalBusiness Schema */}
        <Script
          id="localbusiness-jsonld"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              '@id': 'https://kshiteezpuri.com.np/#localbusiness',
              name: 'Dr. Kshiteez Puri Orthopedic Clinic',
              image: 'https://kshiteezpuri.com.np/images/dr-kshiteez-puri.jpeg',
              telephone: '+9779866366061',
              email: 'kshiteez_puri@outlook.com',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Bharatpur 44200',
                addressLocality: 'Chitwan',
                addressRegion: 'Bagmati',
                addressCountry: 'NP',
              },
              geo: {
                '@type': 'GeoCoordinates',
                latitude: 27.6753,
                longitude: 84.4325,
              },
              openingHoursSpecification: [
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
                  opens: '09:00',
                  closes: '17:00',
                },
              ],
              areaServed: ['Kathmandu Valley', 'Chitwan', 'Pokhara', 'Nepal'],
            }),
          }}
        />

        {/* BreadcrumbList Schema (Homepage) */}
        <Script
          id="breadcrumb-jsonld"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              '@id': 'https://kshiteezpuri.com.np/#breadcrumb',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://kshiteezpuri.com.np' },
              ],
            }),
          }}
        />

        <AppShellGate>
          {/* Floating CTA for mobile */}
          <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white/95 backdrop-blur-md border-t border-gray-100 px-4 py-3 flex items-center justify-between shadow-lg">
            <span className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Need help?
            </span>
            <div className="flex gap-2">
              <a
                href="tel:+9779866366061"
                className="inline-flex items-center gap-1.5 rounded-full bg-black text-white px-4 py-2 text-xs font-medium hover:bg-neutral-800 transition-colors"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Call Now
              </a>
              <a
                href="https://wa.me/9779866366061"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#1a36e8] text-white px-4 py-2 text-xs font-medium hover:bg-[#1226c7] transition-colors"
              >
                <img src="/images/whatsapp-icon.webp.png" alt="WhatsApp" className="w-3.5 h-3.5 object-contain" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Desktop floating CTA */}
          <div className="fixed bottom-6 right-6 z-50 hidden md:flex flex-col gap-3">
            <a
              href="https://wa.me/9779866366061"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-transparent hover:scale-105 transition-transform duration-300"
              aria-label="Contact on WhatsApp"
            >
              <img src="/images/whatsapp-icon.webp.png" alt="WhatsApp" className="w-14 h-14 object-contain" />
              <span className="absolute right-16 bg-white text-gray-900 text-xs font-medium px-3 py-1.5 rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                WhatsApp
              </span>
            </a>
            <a
              href="tel:+9779866366061"
              className="group flex items-center justify-center w-14 h-14 rounded-full bg-black text-white shadow-lg hover:bg-neutral-800 hover:scale-105 transition-all duration-300"
              aria-label="Call now"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span className="absolute right-16 bg-white text-gray-900 text-xs font-medium px-3 py-1.5 rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Call
              </span>
            </a>
          </div>

          {children}
        </AppShellGate>
      </body>
    </html>
  );
}
