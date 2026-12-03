import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import { Fraunces, Instrument_Sans } from 'next/font/google';
import { AppShellGate } from '../components/AppShellGate';
import { JsonLd } from '../components/JsonLd';
import { ORG_ID, WEBSITE_ID, SITE_URL } from '../lib/seo';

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

export const viewport: Viewport = {
  themeColor: '#1a36e8',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://kshiteezpuri.com.np'),
  title: {
    default: 'Orthopedic Doctor in Bharatpur, Chitwan | Dr. Kshiteez Puri',
    template: '%s | Dr. Kshiteez Puri',
  },
  description:
    'Dr. Kshiteez Puri is an orthopedic doctor and surgeon in Bharatpur, Chitwan. Treatment for knee, hip, shoulder and back pain, spine problems, sports injuries, fractures and arthritis. Patients also visit from Kathmandu, Pokhara and across Nepal.',
  applicationName: 'Dr. Kshiteez Puri',
  authors: [{ name: 'Dr. Kshiteez Puri', url: 'https://kshiteezpuri.com.np/about' }],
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
    siteName: 'Dr. Kshiteez Puri',
    title: 'Orthopedic Doctor in Bharatpur, Chitwan | Dr. Kshiteez Puri',
    description:
      'Orthopedic doctor and surgeon in Bharatpur, Chitwan. Knee, hip, shoulder and spine care, sports injuries, fractures and arthritis.',
    url: 'https://kshiteezpuri.com.np',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Orthopedic Doctor in Bharatpur, Chitwan | Dr. Kshiteez Puri',
    description:
      'Orthopedic doctor and surgeon in Bharatpur, Chitwan. Knee, hip, shoulder and spine care, sports injuries, fractures and arthritis.',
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
      </head>
      <body className="min-h-screen bg-white text-[#171717] font-sans selection:bg-[#1a36e8] selection:text-white overflow-x-hidden pb-16 md:pb-0">
        <a href="#main-content" className="skip-link">Skip to content</a>

        <JsonLd
          data={[
            {
              '@context': 'https://schema.org',
              '@type': ['Physician', 'MedicalBusiness'],
              '@id': ORG_ID,
              name: 'Dr. Kshiteez Puri',
              alternateName: ['Dr. Kshiteez Puri, Orthopedic Surgeon', 'Orthopedic Doctor in Bharatpur, Chitwan'],
              url: SITE_URL,
              logo: { '@type': 'ImageObject', url: `${SITE_URL}/icon-512.png`, width: 512, height: 512 },
              image: `${SITE_URL}/images/dr-kshiteez-puri.jpeg`,
              description:
                'Orthopedic surgeon in Bharatpur, Chitwan, Nepal. Knee and hip replacement, sports injuries, fracture care, arthritis and back pain.',
              jobTitle: 'Orthopedic Surgeon',
              medicalSpecialty: 'Orthopedic',
              telephone: '+9779866366061',
              email: 'kshiteez_puri@outlook.com',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Bharatpur 44200',
                addressLocality: 'Bharatpur',
                addressRegion: 'Bagmati Province',
                addressCountry: 'NP',
              },
              geo: { '@type': 'GeoCoordinates', latitude: 27.6753, longitude: 84.4325 },
              hasMap: 'https://maps.app.goo.gl/ksx2PhYvu8b7TEay9',
              openingHours: 'Mo-Fr 09:00-17:00',
              areaServed: [
                { '@type': 'City', name: 'Bharatpur' },
                { '@type': 'AdministrativeArea', name: 'Chitwan' },
                { '@type': 'City', name: 'Kathmandu' },
                { '@type': 'Country', name: 'Nepal' },
              ],
              knowsAbout: [
                'Knee replacement',
                'Hip replacement',
                'Shoulder pain and frozen shoulder',
                'Sports injuries',
                'Fracture management',
                'Arthritis',
                'Arthroscopy',
                'Trauma care',
                'Spine and back pain',
              ],
              alumniOf: [
                { '@type': 'CollegeOrUniversity', name: 'Taishan Medical University' },
                { '@type': 'Organization', name: 'Grande International Hospital' },
              ],
              hasCredential: [
                {
                  '@type': 'EducationalOccupationalCredential',
                  name: 'MBBS',
                  credentialCategory: 'degree',
                  recognizedBy: { '@type': 'CollegeOrUniversity', name: 'Taishan Medical University' },
                },
                {
                  '@type': 'EducationalOccupationalCredential',
                  name: 'National Board of Medical Specialist (NBMS) in Orthopedics',
                  credentialCategory: 'certification',
                },
              ],
              availableService: [
                { '@type': 'MedicalProcedure', name: 'Knee replacement surgery', url: `${SITE_URL}/services/knee-replacement` },
                { '@type': 'MedicalProcedure', name: 'Hip replacement surgery', url: `${SITE_URL}/services/hip-replacement` },
                { '@type': 'MedicalTherapy', name: 'Sports injury treatment', url: `${SITE_URL}/services/sports-injury-treatment` },
                { '@type': 'MedicalProcedure', name: 'Fracture management', url: `${SITE_URL}/services/fracture-management` },
                { '@type': 'MedicalProcedure', name: 'Arthroscopy', url: `${SITE_URL}/services/arthroscopy` },
              ],
              contactPoint: {
                '@type': 'ContactPoint',
                contactType: 'appointments',
                telephone: '+9779866366061',
                email: 'kshiteez_puri@outlook.com',
              },
              sameAs: [
                'https://www.linkedin.com/in/dr-kshiteez-puri-9044a6251/',
                'https://www.instagram.com/kshiteez7/',
                'https://facebook.com/kshiteez2',
              ],
            },
            {
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              '@id': WEBSITE_ID,
              url: SITE_URL,
              name: 'Dr. Kshiteez Puri',
              inLanguage: 'en',
              publisher: { '@id': ORG_ID },
            },
          ]}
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
