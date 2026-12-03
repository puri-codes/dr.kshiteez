'use client';

import React from 'react';
import { Reveal } from './Reveal';
import { useAmbientBackground } from '../hooks/useAmbientBackground';

export const Hero: React.FC = () => {
  const { sectionRef, canvasRef } = useAmbientBackground();

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative isolate min-h-[min(100svh,58rem)] flex items-end overflow-hidden bg-[#F5F7FA] pt-40 pb-14 md:pb-20"
    >
      <canvas ref={canvasRef} className="absolute inset-0 z-0 h-full w-full pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-0 z-[1] pointer-events-none bg-gradient-to-b from-white/10 via-white/0 to-white/80" />

      <div className="container mx-auto px-6 relative z-10 w-full max-w-7xl">

        <h1 className="font-display text-[clamp(3.5rem,14vw,10.5rem)] leading-[0.88] text-[#1a36e8] tracking-[-0.04em] font-medium">
          <span className="block overflow-hidden pb-[0.08em]">
            <span className="rise block" style={{ '--rise-delay': '120ms' } as React.CSSProperties}>Dr. Kshiteez</span>
          </span>
          <span className="block overflow-hidden pb-[0.08em] md:pl-[0.9em]">
            <span className="rise block italic font-normal" style={{ '--rise-delay': '260ms' } as React.CSSProperties}>Puri</span>
          </span>
        </h1>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Physician',
          name: 'Dr. Kshiteez Puri',
          medicalSpecialty: 'Orthopedics',
          description: 'Orthopedic Surgeon Nepal â€” Bone & Joint Specialist. Knee replacement, sports injury treatment, fracture care and arthritis management. Consultations available in Kathmandu and online. Offering trusted medical consultation in Nepal, personalized treatment plans, and specialist orthopedic services for patients across Kathmandu, Lalitpur, Pokhara and beyond.',
          serviceType: ['Knee replacement', 'Sports injury treatment', 'Fracture care', 'Arthritis management'],
          areaServed: ['Kathmandu', 'Lalitpur', 'Pokhara', 'Nepal', 'Online'],
          sameAs: [
            'https://www.linkedin.com/in/dr-kshiteez-puri-9044a6251/',
            'https://www.instagram.com/kshiteez7/',
            'https://facebook.com/kshiteez2'
          ]
        }) }} />

        {/* Statement + CTA */}
        <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-end">
          <Reveal delay={420} className="md:col-span-4 md:col-start-1">
            <p className="text-lg md:text-xl leading-snug text-gray-900 max-w-sm">
              Specialized in the diagnosis, treatment, and surgical management of musculoskeletal conditions and trauma.
            </p>
          </Reveal>

          <Reveal delay={520} className="md:col-span-4">
            <p className="text-base md:text-lg leading-relaxed text-gray-700 max-w-sm md:border-l md:border-[#1a36e8]/30 md:pl-6">
              Dedicated to advancing orthopedic healthcare through clinical practice, research, and medical education.
            </p>
          </Reveal>

          <Reveal delay={620} className="md:col-span-4 flex md:justify-end">
            <a
              href="#contact"
              className="group inline-flex min-h-14 items-center gap-4 rounded-full bg-black pl-8 pr-3 text-base font-medium text-white transition-colors duration-300 hover:bg-[#1a36e8]"
            >
              Reach Me Out
              <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-black transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
