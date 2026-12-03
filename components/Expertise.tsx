import React from 'react';
import { Reveal } from './Reveal';
import { Label } from './Label';

const expertiseData = [
  {
    title: "Orthopedic clinical examination & diagnosis",
    description: "Comprehensive musculoskeletal examination and formulation of differential diagnoses.",
    image: "/images/clinical_examinations.jpg"
  },
  {
    title: "Fracture management & immobilization",
    description: "Closed and open fracture management techniques, casting, splinting, and fixation assistance.",
    image: "/images/Fracture_management.jpg"
  },
  {
    title: "Trauma & emergency orthopedic care",
    description: "Acute trauma management, emergency operative assistance, and post-trauma rehabilitation planning.",
    image: "/images/Trauma.jpg"
  }
];

export const Expertise: React.FC = () => {
  return (
    <section id="expertise" className="py-28 md:py-40 bg-brand-light">
      <div className="container mx-auto px-6 max-w-7xl">
        
        <div className="flex flex-col items-start mb-16 md:mb-24 max-w-3xl">
          <Reveal>
            <Label className="mb-6">EXPERTISE — ORTHOPEDIC SURGEON NEPAL</Label>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="text-4xl md:text-5xl lg:text-7xl text-[#1a36e8] tracking-tight">
              Core Competencies
            </h2>
          </Reveal>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'MedicalBusiness',
            name: 'Dr. Kshiteez Puri Orthopedic Services',
            description: 'Specialized orthopedic services: knee replacement surgery, hip replacement, sports injury treatment, spine and back pain management, arthritis care and fracture treatment across Kathmandu and Nepal.',
            serviceType: ['Knee replacement surgery', 'Hip replacement', 'Sports injury treatment', 'Spine and back pain management', 'Arthritis care', 'Fracture treatment'],
            areaServed: ['Kathmandu', 'Nepal']
          }) }} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-16 items-start">
          {expertiseData.map((item, index) => (
            <Reveal
              key={index}
              delay={150 + index * 100}
              className={`flex flex-col ${index === 1 ? 'md:mt-20' : index === 2 ? 'md:mt-8' : ''}`}
            >
              <div className={`w-full overflow-hidden bg-gray-100 ${index === 1 ? 'aspect-[4/5] rounded-t-[999px]' : 'aspect-[4/5] rounded-sm'}`}>
                <img
                  src={item.image}
                  alt={item.title + " — Dr. Kshiteez Puri Orthopedic Expertise"}
                  className="h-full w-full object-cover mix-blend-multiply"
                  width={800}
                  height={1000}
                  loading="lazy"
                />
              </div>
              <h3 className="mt-6 text-2xl leading-snug text-gray-900">{item.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-gray-700 max-w-sm">{item.description}</p>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
};
