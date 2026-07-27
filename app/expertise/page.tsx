import type { Metadata } from 'next';
import React from 'react';
import { Navbar } from '../../components/Navbar';
import { Footer } from '../../components/Footer';
import { Reveal } from '../../components/Reveal';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Expertise | Dr. Kshiteez Puri — Orthopedic Surgeon Nepal',
  description:
    'Dr. Kshiteez Puri specializes in orthopedic clinical examination, fracture management, trauma & emergency care, joint replacement, sports injury treatment, and spine care in Nepal.',
  openGraph: {
    title: 'Expertise | Dr. Kshiteez Puri — Orthopedic Surgeon Nepal',
    description:
      'Comprehensive orthopedic expertise including fracture management, trauma care, joint replacement, sports injury treatment, and spine care in Nepal.',
  },
  alternates: {
    canonical: 'https://kshiteezpuri.com.np/expertise',
  },
};

const coreCompetencies = [
  {
    title: 'Orthopedic Clinical Examination & Diagnosis',
    description: 'Systematic musculoskeletal examination and formulation of differential diagnoses using evidence-based clinical reasoning. Comprehensive assessment of joint function, range of motion, stability, and neurological status.',
    image: '/images/clinical_examinations.jpg',
    link: '/services',
  },
  {
    title: 'Fracture Management & Immobilization',
    description: 'Expertise in closed and open fracture management techniques including casting, splinting, internal and external fixation. Management of simple and complex fractures across all age groups.',
    image: '/images/Fracture_management.jpg',
    link: '/services',
  },
  {
    title: 'Trauma & Emergency Orthopedic Care',
    description: 'Acute trauma management, emergency operative assistance, damage control orthopedics, and post-trauma rehabilitation planning. Experience in high-energy trauma, poly-trauma, and life-threatening musculoskeletal injuries.',
    image: '/images/Trauma.jpg',
    link: '/services',
  },
];

const specialtyAreas = [
  {
    title: 'Joint Replacement Surgery',
    items: ['Knee Replacement (Total & Partial)', 'Hip Replacement (Primary & Revision)', 'Pre-operative planning & templating', 'Post-operative rehabilitation protocols', 'Patient-specific implant selection'],
    slug: 'knee-replacement',
  },
  {
    title: 'Sports Injury Treatment',
    items: ['ACL & PCL Reconstruction', 'Meniscus Repair & Partial Meniscectomy', 'Shoulder Dislocation Management', 'Rotator Cuff Repair', 'Cartilage Restoration Procedures'],
    slug: 'sports-injury-treatment',
  },
  {
    title: 'Arthritis Management',
    items: ['Osteoarthritis Treatment', 'Rheumatoid Arthritis Management', 'Corticosteroid & Viscosupplementation Injections', 'Lifestyle & Exercise Counseling', 'Surgical Options When Conservative Care Fails'],
    slug: 'arthritis-treatment',
  },
  {
    title: 'Spine Care',
    items: ['Back Pain Evaluation & Management', 'Neck Pain Treatment', 'Sciatica & Radiculopathy Care', 'Disc Herniation Management', 'Non-surgical & Surgical Treatment Options'],
    slug: 'back-pain-treatment',
  },
];

export default function ExpertisePage() {
  return (
    <div className="min-h-screen bg-white text-[#171717] font-sans selection:bg-[#1a36e8] selection:text-white">
      <Navbar />

      <main className="pt-32">
        {/* Hero */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="text-center max-w-4xl mx-auto">
              <Reveal>
                <p className="text-sm font-medium text-gray-500 uppercase tracking-widest mb-4">
                  EXPERTISE — ORTHOPEDIC SURGEON NEPAL
                </p>
              </Reveal>
              <Reveal delay={100}>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium text-[#1a36e8] tracking-tight">
                  Core Competencies & Specialty Areas
                </h1>
              </Reveal>
              <Reveal delay={200}>
                <p className="mt-6 text-gray-600 leading-relaxed max-w-3xl mx-auto">
                  Comprehensive orthopedic care covering the full spectrum of musculoskeletal conditions — 
                  from routine fractures to complex joint replacements, sports injuries, and spine disorders. 
                  Every treatment plan is tailored to the individual patient&apos;s needs, goals, and circumstances.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Core Competencies Grid */}
        <section className="py-16 md:py-24 bg-brand-light/30">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="text-center mb-12">
              <Reveal>
                <h2 className="text-3xl md:text-4xl font-medium text-[#1a36e8] tracking-tight">Core Competencies</h2>
              </Reveal>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {coreCompetencies.map((item, index) => (
                <Reveal key={index} delay={200 + index * 100} className="flex flex-col h-full">
                  <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 flex-grow flex flex-col">
                    <div className="w-full aspect-square rounded-xl overflow-hidden mb-6 bg-gray-50">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover mix-blend-multiply"
                        loading="lazy"
                      />
                    </div>
                    <div className="px-2 pb-4 flex-grow flex flex-col">
                      <h3 className="text-lg font-medium text-gray-900 mb-3 capitalize tracking-wide">
                        {item.title}
                      </h3>
                      <p className="text-gray-500 text-sm leading-relaxed mb-4">
                        {item.description}
                      </p>
                      <Link
                        href={item.link}
                        className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-[#1a36e8] hover:text-[#1226c7] transition-colors"
                      >
                        Learn more
                        <span className="inline-block transition-transform group-hover:translate-x-1">&rarr;</span>
                      </Link>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Specialty Areas */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="text-center mb-12">
              <Reveal>
                <h2 className="text-3xl md:text-4xl font-medium text-[#1a36e8] tracking-tight">Specialty Areas</h2>
              </Reveal>
              <Reveal delay={100}>
                <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
                  Detailed expertise across major orthopedic subspecialties
                </p>
              </Reveal>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {specialtyAreas.map((area, index) => (
                <Reveal key={index} delay={200 + index * 100}>
                  <div className="bg-brand-light/30 rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow h-full">
                    <h3 className="text-xl font-medium text-[#1a36e8] mb-4">{area.title}</h3>
                    <ul className="space-y-3">
                      {area.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-gray-600">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#1a36e8] flex-shrink-0 mt-2"></span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    {area.slug && (
                      <Link
                        href={`/services/${area.slug}`}
                        className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#1a36e8] hover:text-[#1226c7] transition-colors"
                      >
                        Learn more &rarr;
                      </Link>
                    )}
                  </div>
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
                Need specialized orthopedic care?
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto mb-8">
                Every condition is different. A thorough evaluation helps determine the most appropriate treatment approach.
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
            description: 'Specialized orthopedic services: knee replacement surgery, hip replacement, sports injury treatment, spine and back pain management, arthritis care and fracture treatment across Kathmandu and Nepal.',
            url: 'https://kshiteezpuri.com.np/expertise',
            serviceType: ['Knee replacement surgery', 'Hip replacement', 'Sports injury treatment', 'Spine and back pain management', 'Arthritis care', 'Fracture treatment'],
            areaServed: ['Kathmandu', 'Nepal'],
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
