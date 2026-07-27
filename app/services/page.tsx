import type { Metadata } from 'next';
import React from 'react';
import { Navbar } from '../../components/Navbar';
import { Footer } from '../../components/Footer';
import { Reveal } from '../../components/Reveal';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Orthopedic Services | Dr. Kshiteez Puri Nepal',
  description:
    'Comprehensive orthopedic services in Nepal: knee replacement, hip replacement, sports injury treatment, fracture management, arthritis care, spine treatment, and arthroscopic surgery. Consult Dr. Kshiteez Puri in Chitwan or Kathmandu.',
  openGraph: {
    title: 'Orthopedic Services | Dr. Kshiteez Puri Nepal',
    description:
      'Complete orthopedic services in Nepal: joint replacement, sports medicine, fracture care, and spine treatment.',
  },
  alternates: {
    canonical: 'https://kshiteezpuri.com.np/services',
  },
};

const servicesList = [
  {
    title: 'Knee Replacement Surgery',
    description: 'Total knee replacement and partial knee replacement for advanced arthritis, knee deformity, and chronic knee pain unresponsive to conservative treatment. Patient-specific implant selection and comprehensive rehabilitation planning.',
    slug: 'knee-replacement',
    icon: (
      <svg className="w-8 h-8 text-[#1a36e8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    title: 'Hip Replacement Surgery',
    description: 'Primary and revision hip replacement for hip arthritis, avascular necrosis, hip fractures, and degenerative hip conditions. Minimally invasive approaches for faster recovery.',
    slug: 'hip-replacement',
    icon: (
      <svg className="w-8 h-8 text-[#1a36e8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    title: 'Sports Injury Treatment',
    description: 'Comprehensive management of sports-related injuries including ACL tears, meniscus injuries, shoulder dislocations, rotator cuff tears, ligament sprains, and tendonitis. Return-to-sport rehabilitation protocols.',
    slug: 'sports-injury-treatment',
    icon: (
      <svg className="w-8 h-8 text-[#1a36e8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'Fracture Management',
    description: 'Complete fracture care from initial assessment through healing. Closed reduction, casting, splinting, internal and external fixation. Management of simple, complex, and stress fractures across all age groups.',
    slug: 'fracture-management',
    icon: (
      <svg className="w-8 h-8 text-[#1a36e8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: 'Arthritis Treatment',
    description: 'Evidence-based management of osteoarthritis, rheumatoid arthritis, and inflammatory joint conditions. Treatment options include lifestyle modification, medications, injections, and surgical intervention when indicated.',
    slug: 'arthritis-treatment',
    icon: (
      <svg className="w-8 h-8 text-[#1a36e8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
  },
  {
    title: 'Spine & Back Pain Care',
    description: 'Evaluation and treatment of back pain, neck pain, sciatica, disc herniations, spinal stenosis, and degenerative spine conditions. Emphasis on non-surgical management with surgical options when necessary.',
    slug: 'back-pain-treatment',
    icon: (
      <svg className="w-8 h-8 text-[#1a36e8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
  },
  {
    title: 'Arthroscopic Surgery',
    description: 'Minimally invasive diagnostic and therapeutic arthroscopy for knee and shoulder conditions. Includes meniscal repair, ligament reconstruction, cartilage procedures, and joint debridement.',
    slug: 'arthroscopy',
    icon: (
      <svg className="w-8 h-8 text-[#1a36e8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
      </svg>
    ),
  },
  {
    title: 'Trauma & Emergency Care',
    description: 'Acute management of orthopedic emergencies including fractures, dislocations, open fractures, and poly-trauma. Damage control orthopedics and staged reconstruction when indicated.',
    slug: 'trauma-care',
    icon: (
      <svg className="w-8 h-8 text-[#1a36e8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
      </svg>
    ),
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white text-[#171717] font-sans selection:bg-[#1a36e8] selection:text-white">
      <Navbar />

      <main className="pt-32">
        <section className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="text-center max-w-4xl mx-auto mb-16">
              <Reveal>
                <p className="text-sm font-medium text-gray-500 uppercase tracking-widest mb-4">
                  SERVICES — ORTHOPEDIC SURGEON NEPAL
                </p>
              </Reveal>
              <Reveal delay={100}>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium text-[#1a36e8] tracking-tight">
                  Comprehensive Orthopedic Services
                </h1>
              </Reveal>
              <Reveal delay={200}>
                <p className="mt-6 text-gray-600 leading-relaxed max-w-3xl mx-auto">
                  From routine joint pain to complex trauma, every orthopedic condition deserves 
                  thorough evaluation and personalized treatment. Dr. Kshiteez Puri provides 
                  comprehensive orthopedic care across the full spectrum of musculoskeletal disorders.
                </p>
              </Reveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {servicesList.map((service, index) => (
                <Reveal key={index} delay={100 + index * 50}>
                  <Link href={`/services/${service.slug}`} className="block h-full">
                    <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm hover:shadow-md hover:border-[#1a36e8]/20 transition-all duration-300 h-full group">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full bg-[#1a36e8]/10 flex items-center justify-center flex-shrink-0">
                          {service.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h2 className="text-lg md:text-xl font-medium text-gray-900 mb-2 group-hover:text-[#1a36e8] transition-colors">
                            {service.title}
                          </h2>
                          <p className="text-sm text-gray-500 leading-relaxed line-clamp-3">
                            {service.description}
                          </p>
                          <span className="inline-flex items-center gap-1 mt-3 text-sm font-semibold text-[#1a36e8] group-hover:gap-2 transition-all">
                            Learn more
                            <span className="text-lg">&rarr;</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 md:py-24 bg-brand-light/30">
          <div className="container mx-auto px-6 max-w-7xl text-center">
            <Reveal>
              <h2 className="text-3xl md:text-4xl font-medium text-[#1a36e8] tracking-tight mb-4">
                Not sure which service you need?
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto mb-8">
                A thorough clinical evaluation will determine the most appropriate treatment approach for your specific condition.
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

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'MedicalBusiness',
            name: 'Dr. Kshiteez Puri Orthopedic Services',
            description: 'Comprehensive orthopedic services in Nepal: knee replacement, hip replacement, sports injury treatment, fracture management, arthritis care, spine treatment, and arthroscopic surgery.',
            url: 'https://kshiteezpuri.com.np/services',
            serviceType: servicesList.map(s => s.title),
            areaServed: ['Kathmandu', 'Chitwan', 'Nepal'],
            provider: {
              '@type': 'Physician',
              name: 'Dr. Kshiteez Puri',
              medicalSpecialty: 'Orthopedics',
            },
          }),
        }}
      />

      <Footer />
    </div>
  );
}
