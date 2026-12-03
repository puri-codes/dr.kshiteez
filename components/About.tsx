import React from 'react';
import { Reveal } from './Reveal';
import { Label } from './Label';

export const About: React.FC = () => {
  return (
    <section id="about" className="bg-white py-28 md:py-40 flex items-center">
      <div className="w-full px-6 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-24">
          {/* Section Title and Heading */}
          <div className="flex-1">
            <Reveal>
              <Label className="mb-8">ABOUT — ORTHOPEDIC SURGEON NEPAL</Label>
            </Reveal>
            <Reveal delay={200}>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[3rem] text-[#1a36e8] leading-[1.22] tracking-tight text-left max-w-3xl">
                I am Dr. Kshiteez Puri, an Orthopedic Surgeon in Nepal and Kathmandu specializing in bone & joint care, knee and hip replacements, sports injury treatment, and fracture management.
              </h2>
            </Reveal>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Physician',
              name: 'Dr. Kshiteez Puri',
              medicalSpecialty: 'Orthopedics',
              description: 'Offering trusted medical consultation in Nepal, personalized treatment plans, and specialist orthopedic services for patients across Kathmandu, Lalitpur, Pokhara and beyond.',
              serviceType: ['Orthopedic consultation', 'Knee replacement', 'Hip replacement', 'Sports injury treatment', 'Fracture care', 'Arthritis management'],
              areaServed: ['Kathmandu', 'Lalitpur', 'Pokhara', 'Nepal', 'Online']
            }) }} />
          </div>

          {/* Image: a printed photo, slightly off-square */}
          <div className="flex-1 flex justify-center lg:justify-end mb-8 lg:mb-0">
            <Reveal delay={300}>
              <figure className="relative w-full max-w-[340px] rotate-[2.2deg] bg-white p-3 pb-12 shadow-[0_2px_0_rgba(23,23,23,0.04),0_30px_50px_-30px_rgba(23,23,23,0.45)] ring-1 ring-gray-900/10">
                <span aria-hidden="true" className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-3 bg-[#1a36e8]/15 backdrop-blur-[1px]" />
                <img
                  src="/images/dr-kshiteez-puri.jpeg"
                  alt="Dr. Kshiteez Puri — Orthopedic Surgeon Nepal — Bone & Joint Specialist"
                  width={680}
                  height={906}
                  className="aspect-[3/4] w-full object-cover"
                  loading="lazy"
                />
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
