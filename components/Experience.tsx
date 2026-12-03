import React from 'react';
import { Reveal } from './Reveal';
import { Label } from './Label';

const experiences = [
  {
    company: "Grande International Hospital",
    role: "Orthopedics Trainee / Resident | Duration: 3 years",
    description: "Evaluation and management of orthopedic OPD and IPD patients; exposure to trauma, fracture management, emergency care; assisted in elective and emergency surgeries; pre- and post-operative patient management."
  },
  {
    company: "NBMS - Orthopedics",
    role: "National Board of Medical Specialist (Equivalent to TU) | Completed: 2025",
    description: "Specialist training in orthopedics completed at Grande International Hospital."
  },
  {
    company: "Taishan Medical University",
    role: "MBBS | 2012 - 2018",
    description: "Undergraduate medical training (MBBS)."
  }
];

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-28 md:py-40 bg-white">
      <div className="container mx-auto px-6 max-w-7xl">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          
          {/* Header */}
          <div className="md:col-span-4 md:sticky md:top-28 md:self-start">
            <Reveal>
              <Label className="mb-6">EXPERIENCE — ORTHOPEDIC CARE NEPAL</Label>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="text-4xl md:text-6xl text-[#1a36e8] tracking-tight">
                Professional Journey
              </h2>
            </Reveal>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Physician',
              name: 'Dr. Kshiteez Puri',
              description: 'Clinical and surgical experience in orthopedic practice, trauma and fracture care, joint replacement and sports injury management in Kathmandu and regional centers across Nepal.',
              medicalSpecialty: 'Orthopedics',
              areaServed: ['Kathmandu', 'Nepal']
            }) }} />
          </div>

          {/* Timeline */}
          <ol className="md:col-span-8 relative border-l border-gray-900/20 ml-2 md:ml-0">
            {experiences.map((exp, index) => (
              <li key={index} className="relative pl-8 md:pl-12 pb-14 last:pb-0">
                <span aria-hidden="true" className="absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full border-2 border-[#1a36e8] bg-white" />
                <Reveal delay={150 + index * 80}>
                  <h3 className="text-2xl md:text-3xl text-gray-900 leading-snug">{exp.company}</h3>
                  <p className="mt-2 text-[0.95rem] font-medium text-[#1a36e8]">{exp.role}</p>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-gray-700">{exp.description}</p>
                </Reveal>
              </li>
            ))}
          </ol>

        </div>

      </div>
    </section>
  );
};
