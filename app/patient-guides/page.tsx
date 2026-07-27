import type { Metadata } from 'next';
import React from 'react';
import { Navbar } from '../../components/Navbar';
import { Footer } from '../../components/Footer';
import { Reveal } from '../../components/Reveal';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Patient Education Guides | Dr. Kshiteez Puri Nepal',
  description: 'Patient education resources from Dr. Kshiteez Puri. Learn about orthopedic conditions, treatment options, surgical preparation, and recovery planning in Nepal.',
  openGraph: {
    title: 'Patient Education Guides | Dr. Kshiteez Puri Nepal',
    description: 'Comprehensive patient education resources for orthopedic care.',
  },
  alternates: {
    canonical: 'https://kshiteezpuri.com.np/patient-guides',
  },
};

const guides = [
  { title: 'Preparing for Orthopedic Surgery', summary: 'Essential steps to prepare for your surgery including medical clearance, medication management, and home preparation.', link: '/patient-guides/preparing-for-surgery' },
  { title: 'Understanding Your X-rays & MRI', summary: 'A simple guide to understanding common orthopedic imaging studies and what your doctor looks for.', link: '/patient-guides/understanding-imaging' },
  { title: 'Pain Management After Surgery', summary: 'Learn about different pain management options including medications, nerve blocks, and non-pharmacological approaches.', link: '/patient-guides/pain-management' },
  { title: 'Nutrition for Bone Health', summary: 'Dietary recommendations to support bone healing, joint health, and recovery after orthopedic surgery.', link: '/patient-guides/bone-health-nutrition' },
  { title: 'Exercise After Joint Replacement', summary: 'Safe exercises to maintain mobility and strength after knee or hip replacement surgery.', link: '/patient-guides/exercise-after-replacement' },
  { title: 'When to Call Your Surgeon', summary: 'Guidance on recognizing post-operative warning signs that require immediate medical attention.', link: '/patient-guides/when-to-call-surgeon' },
  { title: 'Medical Tourism in Nepal', summary: 'Information for international patients considering orthopedic treatment in Nepal including travel, accommodation, and care coordination.', link: '/patient-guides/medical-tourism-nepal' },
  { title: 'Preparing Your Home for Recovery', summary: 'Home modification checklist to create a safe and comfortable recovery environment after orthopedic surgery.', link: '/patient-guides/home-recovery-preparation' },
];

export default function PatientGuidesPage() {
  return (
    <div className="min-h-screen bg-white text-[#171717] font-sans selection:bg-[#1a36e8] selection:text-white">
      <Navbar />
      <main className="pt-32">
        <section className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="text-center max-w-4xl mx-auto mb-16">
              <Reveal>
                <p className="text-sm font-medium text-gray-500 uppercase tracking-widest mb-4">PATIENT EDUCATION</p>
              </Reveal>
              <Reveal delay={100}>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium text-[#1a36e8] tracking-tight">Patient Education Guides</h1>
              </Reveal>
              <Reveal delay={200}>
                <p className="mt-6 text-gray-600 max-w-3xl mx-auto">Practical information to help you understand your condition, prepare for treatment, and navigate your recovery with confidence.</p>
              </Reveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {guides.map((guide, i) => (
                <Reveal key={i} delay={100 + i * 50}>
                  <Link href={guide.link} className="block h-full">
                    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md hover:border-[#1a36e8]/20 transition-all h-full">
                      <h2 className="text-lg font-medium text-gray-900 mb-3">{guide.title}</h2>
                      <p className="text-sm text-gray-500 leading-relaxed">{guide.summary}</p>
                      <span className="inline-flex items-center gap-1 mt-3 text-sm font-semibold text-[#1a36e8] hover:gap-2 transition-all">Read guide &rarr;</span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-brand-light/30">
          <div className="container mx-auto px-6 max-w-7xl text-center">
            <Reveal>
              <h2 className="text-3xl md:text-4xl font-medium text-[#1a36e8] tracking-tight mb-4">Need Personalized Advice?</h2>
              <p className="text-gray-600 max-w-2xl mx-auto mb-8">While these guides provide general information, your specific situation may require individual medical advice.</p>
              <Link href="/contact" className="group inline-flex items-center justify-center gap-3 rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-neutral-800 hover:scale-105">
                Book a Consultation
                <span className="h-2 w-2 rounded-full bg-white transition-transform duration-300 group-hover:scale-150" />
              </Link>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
