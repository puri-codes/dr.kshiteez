import type { Metadata } from 'next';
import React from 'react';
import { Navbar } from '../../components/Navbar';
import { Footer } from '../../components/Footer';
import { Reveal } from '../../components/Reveal';

export const metadata: Metadata = {
  title: 'Experience | Dr. Kshiteez Puri — Orthopedic Surgeon Nepal',
  description:
    'Professional journey of Dr. Kshiteez Puri: Orthopedic specialist trained at Grande International Hospital, NBMS certified, MBBS from Taishan Medical University. Clinical experience in trauma, joint replacement, fracture care, and sports injuries.',
  openGraph: {
    title: 'Experience | Dr. Kshiteez Puri — Orthopedic Surgeon Nepal',
    description:
      'Professional journey of Dr. Kshiteez Puri — orthopedic specialist trained at Grande International Hospital, Kathmandu.',
  },
  alternates: {
    canonical: 'https://kshiteezpuri.com.np/experience',
  },
};

const experiences = [
  {
    company: 'Grande International Hospital',
    role: 'Orthopedics Trainee / Resident | 3 Years',
    location: 'Kathmandu, Nepal',
    description: 'Comprehensive clinical and surgical training in orthopedics at one of Nepal\'s leading tertiary care hospitals. Responsibilities included evaluation and management of orthopedic outpatient and inpatient cases, exposure to complex trauma and fracture management, emergency orthopedic care, assistance in elective and emergency surgeries including joint replacements, fracture fixations, and arthroscopic procedures. Active involvement in pre-operative planning, post-operative patient management, and multidisciplinary care coordination.',
    highlights: [
      'Assisted in over 100+ surgical procedures including joint replacements and trauma fixations',
      'Managed acute trauma and emergency orthopedic cases in a high-volume setting',
      'Developed expertise in fracture reduction, casting, splinting, and external fixation',
      'Participated in orthopedic OPD evaluating 30+ patients daily',
    ],
  },
  {
    company: 'NBMS — Orthopedics',
    role: 'National Board of Medical Specialist (Equivalent to TU) | Completed 2025',
    location: 'Nepal',
    description: 'Successfully completed the rigorous specialist training program in orthopedics under the National Board of Medical Specialists (NBMS), equivalent to Tribhuvan University standards. This comprehensive program encompassed advanced orthopedic surgery, trauma management, joint replacement, sports medicine, pediatric orthopedics, and spine care.',
    highlights: [
      'Certified orthopedic specialist meeting national competency standards',
      'Training covered full spectrum of orthopedic subspecialties',
      'Emphasis on evidence-based practice and clinical decision-making',
    ],
  },
  {
    company: 'Taishan Medical University',
    role: 'MBBS | 2012 — 2018',
    location: 'China',
    description: 'Completed undergraduate medical training (Bachelor of Medicine, Bachelor of Surgery) at Taishan Medical University, China. The program provided comprehensive foundation in medical sciences, clinical medicine, surgical principles, and patient care.',
    highlights: [
      'Comprehensive medical education with clinical rotations',
      'Foundational training in anatomy, physiology, pathology, and pharmacology',
      'Clinical clerkships across major medical and surgical disciplines',
    ],
  },
];

export default function ExperiencePage() {
  return (
    <div className="min-h-screen bg-white text-[#171717] font-sans selection:bg-[#1a36e8] selection:text-white">
      <Navbar />

      <main className="pt-32">
        <section className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="text-center mb-16">
              <Reveal>
                <p className="text-sm font-medium text-gray-500 uppercase tracking-widest mb-4">
                  EXPERIENCE — ORTHOPEDIC CARE NEPAL
                </p>
              </Reveal>
              <Reveal delay={100}>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium text-[#1a36e8] tracking-tight">
                  Professional Journey
                </h1>
              </Reveal>
              <Reveal delay={200}>
                <p className="mt-6 text-gray-600 max-w-2xl mx-auto leading-relaxed">
                  A dedicated path in orthopedic surgery built on rigorous training, 
                  clinical experience, and a commitment to advancing musculoskeletal care in Nepal.
                </p>
              </Reveal>
            </div>

            <div className="max-w-4xl mx-auto flex flex-col gap-8">
              {experiences.map((exp, index) => (
                <Reveal key={index} delay={200 + index * 100}>
                  <div className="bg-white/60 backdrop-blur-sm border border-gray-100 rounded-2xl p-8 md:p-10 hover:bg-white hover:shadow-md transition-all duration-300">
                    <div className="flex items-start gap-2 mb-4">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#1a36e8] flex-shrink-0 mt-2"></span>
                      <div>
                        <h2 className="text-2xl font-medium text-[#1a36e8]">{exp.company}</h2>
                        <p className="text-sm font-medium text-gray-500 uppercase tracking-wider mt-1">
                          {exp.role}
                        </p>
                        {exp.location && (
                          <p className="text-xs text-gray-400 uppercase tracking-wider mt-1">
                            {exp.location}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="ml-5 pl-5 border-l border-gray-100">
                      <p className="text-gray-600 leading-relaxed mb-4">{exp.description}</p>
                      {exp.highlights && (
                        <ul className="space-y-2">
                          {exp.highlights.map((h, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                              <span className="text-[#1a36e8] mt-1 flex-shrink-0">•</span>
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Physician',
            name: 'Dr. Kshiteez Puri',
            medicalSpecialty: 'Orthopedics',
            description: 'Clinical and surgical experience in orthopedic practice, trauma and fracture care, joint replacement and sports injury management in Kathmandu and across Nepal.',
            url: 'https://kshiteezpuri.com.np/experience',
            knowsAbout: ['Knee Replacement', 'Hip Replacement', 'Fracture Management', 'Sports Injury Treatment', 'Arthroscopic Surgery'],
            hasCredential: [
              { '@type': 'EducationalOccupationalCredential', credentialCategory: 'MBBS', name: 'Bachelor of Medicine, Bachelor of Surgery', educationalInstitution: 'Taishan Medical University' },
              { '@type': 'EducationalOccupationalCredential', credentialCategory: 'Specialist', name: 'NBMS Orthopedics', educationalInstitution: 'Grande International Hospital' },
            ],
            worksFor: { '@type': 'Hospital', name: 'Grande International Hospital', location: 'Kathmandu, Nepal' },
          }),
        }}
      />

      <Footer />
    </div>
  );
}
