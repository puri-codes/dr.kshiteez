'use client';

import React from 'react';
import { Reveal } from './Reveal';
import { Label } from './Label';
import { useAmbientBackground } from '../hooks/useAmbientBackground';

export const Contact: React.FC = () => {
  const { sectionRef, canvasRef } = useAmbientBackground();

  // No backend is configured, so send through the visitor's mail app,
  // addressed to the clinic email already published on the site.
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = `${data.get('firstName') ?? ''} ${data.get('lastName') ?? ''}`.trim();
    const body = `${data.get('message') ?? ''}

${name}
${data.get('email') ?? ''}`;
    const subject = `Consultation enquiry from ${name}`;
    window.location.href = `mailto:kshiteez_puri@outlook.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative isolate py-24 md:py-36 overflow-hidden bg-[#F5F7FA]"
    >
      <canvas ref={canvasRef} className="absolute inset-0 z-0 h-full w-full pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-0 z-[1] pointer-events-none bg-gradient-to-b from-white/20 via-white/0 to-white/75" />

      <div className="container mx-auto px-6 relative z-10 max-w-3xl flex flex-col items-center text-center">
        
        <Reveal>
          <Label className="mb-6 justify-center">BOOK AN ORTHOPEDIC CONSULTATION</Label>
        </Reveal>
        
        <Reveal delay={100}>
          <h2 className="text-4xl md:text-5xl lg:text-7xl text-[#1a36e8] tracking-tight mb-12 md:mb-16 max-w-3xl leading-[1.05]">
            Reach Me Out
          </h2>
        </Reveal>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'MedicalBusiness',
          name: 'Dr. Kshiteez Puri Orthopedic Clinic',
          description: 'Specialized orthopedic services: knee replacement surgery, hip replacement, sports injury treatment, spine and back pain management, arthritis care and fracture treatment across Kathmandu and Nepal. To schedule an appointment for orthopedic consultation, knee replacement evaluation, sports injury treatment or fracture care, contact the clinic in Kathmandu or request an online doctor consultation across Nepal.',
          serviceType: ['Orthopedic consultation', 'Knee replacement evaluation', 'Sports injury treatment', 'Fracture care'],
          areaServed: ['Kathmandu', 'Nepal', 'Online'],
          telephone: '+9779866366061'
        }) }} />

        <Reveal delay={200} className="w-full">
          <form className="w-full flex flex-col gap-8" onSubmit={handleSubmit}>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col text-left">
                <label htmlFor="firstName" className="text-[0.95rem] font-medium text-gray-800 mb-1">First name *</label>
                <input 
                  type="text" 
                  id="firstName" 
                  name="firstName"
                  autoComplete="given-name"
                  required
                  className="field"
                />
              </div>
              <div className="flex flex-col text-left">
                <label htmlFor="lastName" className="text-[0.95rem] font-medium text-gray-800 mb-1">Last name *</label>
                <input 
                  type="text" 
                  id="lastName" 
                  name="lastName"
                  autoComplete="family-name"
                  required
                  className="field"
                />
              </div>
            </div>

            <div className="flex flex-col text-left">
              <label htmlFor="email" className="text-[0.95rem] font-medium text-gray-800 mb-1">Email *</label>
              <input 
                type="email" 
                id="email" 
                name="email"
                autoComplete="email"
                required
                className="field"
              />
            </div>

            <div className="flex flex-col text-left">
              <label htmlFor="message" className="text-[0.95rem] font-medium text-gray-800 mb-1">Message</label>
              <textarea 
                id="message" 
                name="message"
                rows={4}
                className="field resize-none"
              ></textarea>
            </div>

            <div className="mt-4">
              <button 
                type="submit" 
                className="w-full min-h-14 rounded-full bg-black text-base font-medium text-white transition-colors duration-300 hover:bg-[#1a36e8]"
              >
                Send
              </button>
            </div>

          </form>
        </Reveal>

      </div>
    </section>
  );
};
