import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Script from 'next/script';
import './globals.css';
import { Fraunces, Instrument_Sans } from 'next/font/google';
import { AppShellGate } from '../components/AppShellGate';

const display = Fraunces({
  subsets: ['latin'],
  axes: ['opsz', 'SOFT'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const body = Instrument_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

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
    <html lang="en" className={`scroll-smooth ${display.variable} ${body.variable}`}>
      <head>
        {/* Third-party tags: plain async scripts so they never block parsing or hydration */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-DJHEK6F34B" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-DJHEK6F34B');`,
          }}
        />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5747270303666379"
          crossOrigin="anonymous"
        />
        <link rel="preconnect" href="https://www.googletagmanager.com" crossOrigin="anonymous" />
        <meta name="keywords" content={KEYWORDS.join(', ')} />
        <meta name="author" content="Dr. Kshiteez Puri" />
        <meta name="robots" content="index, follow" />
        <meta name="googlebot" content="index, follow, max-video-preview:-1, max-image-preview:large, max-snippet:-1" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/favicon.svg" />
      </head>
      <body className="min-h-screen bg-white text-[#171717] font-sans selection:bg-[#1a36e8] selection:text-white overflow-x-hidden pb-16 md:pb-0">
        <a href="#main-content" className="skip-link">Skip to content</a>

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
          <div className="fixed inset-x-0 bottom-0 z-50 md:hidden border-t border-gray-200/70 bg-white/90 backdrop-blur-xl px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] flex items-center justify-between gap-3">
            <span className="text-sm font-semibold text-gray-800">Need help?</span>
            <div className="flex gap-2">
              <a
                href="tel:+9779866366061"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-black text-white px-5 text-sm font-medium transition-colors hover:bg-neutral-800 active:scale-[0.98]"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Call Now
              </a>
              <a
                href="https://wa.me/9779866366061"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#1a36e8] text-white px-5 text-sm font-medium transition-colors hover:bg-[#1226c7] active:scale-[0.98]"
              >
                <img src="/images/whatsapp-icon.webp.png" alt="" width={16} height={16} className="w-4 h-4 object-contain" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Desktop floating CTA */}
          <div className="fixed bottom-6 right-6 z-50 hidden md:flex flex-col items-end gap-3">
            <a
              href="https://wa.me/9779866366061"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-lg ring-1 ring-black/5 transition-transform duration-200 hover:-translate-y-0.5"
              aria-label="Contact on WhatsApp"
            >
              <img src="/images/whatsapp-icon.webp.png" alt="" width={56} height={56} className="h-14 w-14 object-contain" />
              <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded-lg bg-gray-900 px-3 py-1.5 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                WhatsApp
              </span>
            </a>
            <a
              href="tel:+9779866366061"
              className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-black text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-neutral-800"
              aria-label="Call now"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded-lg bg-gray-900 px-3 py-1.5 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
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
