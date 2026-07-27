import type { Metadata } from 'next';
import React from 'react';
import { Navbar } from '../../components/Navbar';
import { Footer } from '../../components/Footer';
import { Reveal } from '../../components/Reveal';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About Dr. Kshiteez Puri | Orthopedic Surgeon Nepal',
  description:
    'Learn about Dr. Kshiteez Puri, an orthopedic surgeon in Nepal with specialist training from Grande International Hospital and NBMS. Expertise in joint replacement, fracture care, sports injury treatment, and spine care.',
  openGraph: {
    title: 'About Dr. Kshiteez Puri | Orthopedic Surgeon Nepal',
    description:
      'Learn about Dr. Kshiteez Puri, an orthopedic surgeon in Nepal with specialist training from Grande International Hospital and NBMS.',
  },
  alternates: {
    canonical: 'https://kshiteezpuri.com.np/about',
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-[#171717] font-sans selection:bg-[#1a36e8] selection:text-white">
      <Navbar />

      <main className="pt-32">
        {/* Hero Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">
              <div className="flex-1">
                <Reveal>
                  <p className="text-sm font-medium text-gray-500 uppercase tracking-widest mb-6">
                    ABOUT — ORTHOPEDIC SURGEON NEPAL
                  </p>
                </Reveal>
                <Reveal delay={100}>
                  <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium text-[#1a36e8] leading-tight tracking-tight">
                    Dr. Kshiteez Puri
                  </h1>
                </Reveal>
                <Reveal delay={200}>
                  <p className="text-xl text-gray-600 mt-6 leading-relaxed max-w-2xl">
                    Orthopedic Surgeon in Nepal specializing in bone and joint care, 
                    knee and hip replacements, sports injury treatment, fracture management, 
                    and spine care. Based in Chitwan, serving patients across Kathmandu, 
                    Lalitpur, Pokhara, and all of Nepal.
                  </p>
                </Reveal>
              </div>
              <div className="flex-1 flex justify-center lg:justify-end">
                <Reveal delay={300}>
                  <div className="relative w-full max-w-[340px] aspect-[3/4] rounded-2xl overflow-hidden shadow-lg">
                    <img
                      src="/images/dr-kshiteez-puri.jpeg"
                      alt="Dr. Kshiteez Puri — Orthopedic Surgeon Nepal — Bone & Joint Specialist"
                      className="w-full h-full object-cover"
                      loading="eager"
                    />
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* Qualifications Section */}
        <section className="py-16 md:py-24 bg-brand-light/30">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
              <div className="md:col-span-4">
                <Reveal>
                  <h2 className="text-sm font-medium text-gray-500 uppercase tracking-widest mb-4">
                    QUALIFICATIONS
                  </h2>
                </Reveal>
                <Reveal delay={100}>
                  <h3 className="text-4xl md:text-5xl font-medium text-[#1a36e8] tracking-tight">
                    Medical Training & Credentials
                  </h3>
                </Reveal>
              </div>
              <div className="md:col-span-8 flex flex-col gap-6">
                <Reveal delay={200}>
                  <div className="bg-white/60 backdrop-blur-sm border border-white rounded-2xl p-8 md:p-10 hover:bg-white transition-colors duration-300">
                    <div className="flex flex-col md:flex-row gap-6 items-start">
                      <div className="flex-shrink-0">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#1a36e8] flex-shrink-0 block mt-2"></span>
                      </div>
                      <div>
                        <h4 className="text-2xl font-medium text-[#1a36e8] mb-2">Grande International Hospital</h4>
                        <p className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-3">
                          Orthopedics Trainee / Resident | 3 Years
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                          Comprehensive training in evaluation and management of orthopedic OPD and IPD patients. 
                          Extensive exposure to trauma surgery, fracture management, emergency orthopedic care. 
                          Assisted in elective and emergency surgeries including joint replacements, fracture fixations, 
                          and arthroscopic procedures. Managed pre-operative planning and post-operative patient care.
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>

                <Reveal delay={300}>
                  <div className="bg-white/60 backdrop-blur-sm border border-white rounded-2xl p-8 md:p-10 hover:bg-white transition-colors duration-300">
                    <div className="flex flex-col md:flex-row gap-6 items-start">
                      <div className="flex-shrink-0">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#1a36e8] flex-shrink-0 block mt-2"></span>
                      </div>
                      <div>
                        <h4 className="text-2xl font-medium text-[#1a36e8] mb-2">NBMS — Orthopedics</h4>
                        <p className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-3">
                          National Board of Medical Specialist (Equivalent to TU) | Completed 2025
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                          Specialist training in orthopedics completed at Grande International Hospital, 
                          Kathmandu. Rigorous clinical and surgical training meeting national standards 
                          for orthopedic specialist certification.
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>

                <Reveal delay={400}>
                  <div className="bg-white/60 backdrop-blur-sm border border-white rounded-2xl p-8 md:p-10 hover:bg-white transition-colors duration-300">
                    <div className="flex flex-col md:flex-row gap-6 items-start">
                      <div className="flex-shrink-0">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#1a36e8] flex-shrink-0 block mt-2"></span>
                      </div>
                      <div>
                        <h4 className="text-2xl font-medium text-[#1a36e8] mb-2">Taishan Medical University</h4>
                        <p className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-3">
                          MBBS | 2012 — 2018
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                          Undergraduate medical training (MBBS) with comprehensive foundation in medical 
                          sciences, clinical medicine, and surgical principles.
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* Philosophy Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
              <div className="md:col-span-4">
                <Reveal>
                  <h2 className="text-sm font-medium text-gray-500 uppercase tracking-widest mb-4">
                    PHILOSOPHY
                  </h2>
                </Reveal>
                <Reveal delay={100}>
                  <h3 className="text-4xl md:text-5xl font-medium text-[#1a36e8] tracking-tight">
                    Approach to Patient Care
                  </h3>
                </Reveal>
              </div>
              <div className="md:col-span-8">
                <Reveal delay={200}>
                  <div className="space-y-6 text-gray-600 leading-relaxed text-lg">
                    <p>
                      Orthopedic care is not just about treating bones and joints. It is about understanding 
                      how pain and limited mobility affect a person&apos;s daily life, work, and family 
                      responsibilities. Every patient who walks into the clinic carries a unique story of 
                      how their condition developed and how it impacts their quality of life.
                    </p>
                    <p>
                      My approach begins with listening. A thorough clinical examination and clear 
                      communication form the foundation of accurate diagnosis. Patients deserve to 
                      understand their condition in plain language — what is happening, why it is 
                      happening, and what options exist for treatment.
                    </p>
                    <p>
                      Treatment decisions are made collaboratively, weighing the benefits and risks 
                      of surgical and non-surgical approaches. The goal is always to restore function, 
                      relieve pain, and help patients return to the activities that matter most to them.
                    </p>
                    <p>
                      Whether the concern involves knee arthritis requiring joint replacement, a 
                      sports injury needing arthroscopic evaluation, or a fracture requiring careful 
                      management, each treatment plan is tailored to the individual patient.
                    </p>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* Skills & Expertise Overview */}
        <section className="py-16 md:py-24 bg-brand-light/30">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
              <div className="md:col-span-4">
                <Reveal>
                  <h2 className="text-sm font-medium text-gray-500 uppercase tracking-widest mb-4">
                    CLINICAL SKILLS
                  </h2>
                </Reveal>
                <Reveal delay={100}>
                  <h3 className="text-4xl md:text-5xl font-medium text-[#1a36e8] tracking-tight">
                    Areas of Expertise
                  </h3>
                </Reveal>
              </div>
              <div className="md:col-span-8">
                <Reveal delay={200}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { title: 'Joint Replacement Surgery', desc: 'Knee and hip replacement with patient-specific planning and rehabilitation guidance.' },
                      { title: 'Fracture Management', desc: 'Closed and open reduction, internal and external fixation, casting and splinting.' },
                      { title: 'Sports Injury Treatment', desc: 'ACL tears, meniscus injuries, shoulder dislocations, and ligament repairs.' },
                      { title: 'Arthroscopic Surgery', desc: 'Minimally invasive diagnostic and therapeutic arthroscopy of knee and shoulder.' },
                      { title: 'Spine Care', desc: 'Evaluation and non-surgical management of back pain, neck pain, and sciatica.' },
                      { title: 'Trauma & Emergency Care', desc: 'Acute trauma management, emergency operative assistance, and post-trauma rehabilitation.' },
                      { title: 'Arthritis Management', desc: 'Comprehensive care for osteoarthritis, rheumatoid arthritis, and inflammatory joint conditions.' },
                      { title: 'Orthopedic Clinical Examination', desc: 'Systematic musculoskeletal examination and formulation of differential diagnoses.' },
                    ].map((skill, i) => (
                      <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                        <h4 className="text-base font-medium text-gray-900 mb-2">{skill.title}</h4>
                        <p className="text-sm text-gray-500 leading-relaxed">{skill.desc}</p>
                      </div>
                    ))}
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-6 max-w-7xl">
            <Reveal>
              <div className="rounded-[2rem] bg-brand-light/40 border border-gray-100 p-8 md:p-12 shadow-sm text-center">
                <p className="text-sm font-medium uppercase tracking-widest text-gray-500 mb-4">
                  CONSULTATION
                </p>
                <h3 className="text-3xl md:text-4xl lg:text-5xl font-medium text-[#1a36e8] tracking-tight mb-5">
                  Ready to discuss your orthopedic concern?
                </h3>
                <p className="max-w-2xl mx-auto text-gray-600 leading-relaxed mb-8">
                  Whether you are experiencing joint pain, recovering from an injury, or considering surgery, 
                  a consultation is the first step toward answers.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center justify-center gap-3 rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-neutral-800 hover:scale-105"
                  >
                    Book Appointment
                    <span className="h-2 w-2 rounded-full bg-white transition-transform duration-300 group-hover:scale-150" />
                  </Link>
                  <a
                    href="tel:+9779866366061"
                    className="inline-flex items-center justify-center rounded-full border border-gray-200 bg-white px-6 py-3 text-sm font-medium text-gray-700 transition-colors hover:border-[#1a36e8]/25 hover:text-[#1a36e8]"
                  >
                    Call +977 9866366061
                  </a>
                </div>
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
            '@type': 'Physician',
            name: 'Dr. Kshiteez Puri',
            medicalSpecialty: 'Orthopedics',
            description: 'Orthopedic Surgeon in Nepal with specialist training from Grande International Hospital and NBMS. Expertise in joint replacement, fracture care, sports injuries, and spine care.',
            url: 'https://kshiteezpuri.com.np/about',
            image: 'https://kshiteezpuri.com.np/images/dr-kshiteez-puri.jpeg',
            telephone: '+9779866366061',
            email: 'kshiteez_puri@outlook.com',
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Bharatpur 44200, Chitwan',
              addressCountry: 'NP',
            },
            qualification: [
              { '@type': 'EducationalOccupationalCredential', credentialCategory: 'MBBS', name: 'Bachelor of Medicine, Bachelor of Surgery', educationalInstitution: 'Taishan Medical University' },
              { '@type': 'EducationalOccupationalCredential', credentialCategory: 'Specialist', name: 'National Board of Medical Specialist in Orthopedics' },
            ],
            knowsAbout: [
              'Knee Replacement', 'Hip Replacement', 'Fracture Management', 'Sports Injury Treatment',
              'Arthroscopic Surgery', 'Arthritis Management', 'Spine Care', 'Trauma Surgery',
            ],
            areaServed: ['Kathmandu', 'Lalitpur', 'Pokhara', 'Chitwan', 'Nepal'],
            sameAs: [
              'https://www.linkedin.com/in/dr-kshiteez-puri-9044a6251/',
              'https://www.instagram.com/kshiteez7/',
              'https://facebook.com/kshiteez2',
            ],
          }),
        }}
      />

      <Footer />
    </div>
  );
}
