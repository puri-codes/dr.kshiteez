import type { Metadata } from 'next';
import React from 'react';
import { Navbar } from '../../components/Navbar';
import { Footer } from '../../components/Footer';
import { Reveal } from '../../components/Reveal';
import Link from 'next/link';
import { Label } from '../../components/Label';
import { JsonLd } from '../../components/JsonLd';
import { breadcrumbLd, pageLd } from '../../lib/seo';

export const metadata: Metadata = {
  title: 'FAQs',
  description: 'Answers to common questions about orthopedic surgery, knee and hip replacement, fractures, sports injuries and recovery.',
  twitter: { card: 'summary_large_image', images: ['/opengraph-image'] },
  openGraph: {
    images: ['/opengraph-image'],
    title: 'FAQs | Dr. Kshiteez Puri',
    description: 'Answers to common questions about orthopedic surgery, knee and hip replacement, fractures, sports injuries and recovery.',
  },
  alternates: {
    canonical: 'https://kshiteezpuri.com.np/faq',
  },
};

const faqCategories = [
  {
    category: 'General Orthopedics',
    faqs: [
      { q: 'Who is an orthopedic doctor in Bharatpur, Chitwan?', a: 'Dr. Kshiteez Puri is an orthopedic doctor and surgeon based in Bharatpur, Chitwan. He treats bone, joint and spine problems, including knee and hip replacement, sports injuries, fractures and arthritis. You can book through the contact page or call +977 9866366061.' },
      { q: 'Is a bone doctor the same as an orthopedic doctor?', a: 'Yes. People often say bone doctor, bone specialist or joint doctor, and all of these usually mean an orthopedic doctor. In Nepali this is a हड्डी रोग विशेषज्ञ (haddi rog bishesagya). Orthopedic and orthopaedic are two spellings of the same word.' },
      { q: 'Which doctor should I see for knee pain?', a: 'An orthopedic doctor is the right specialist for knee pain that lasts more than a few days, follows an injury, or makes it hard to walk or climb stairs. Dr. Kshiteez Puri evaluates the cause, from arthritis to ligament and meniscus injuries, and explains the treatment options.' },
      { q: 'Which doctor should I see for shoulder pain or a frozen shoulder?', a: 'Shoulder pain, stiffness that limits how far you can lift your arm, and frozen shoulder are all assessed by an orthopedic doctor. Most frozen shoulders improve with physiotherapy and medicines, and surgery is only considered for cases that do not respond.' },
      { q: 'Do you treat back pain and spine problems?', a: 'Yes. Dr. Kshiteez Puri evaluates back pain, neck pain, sciatica and other spine problems. Most back pain improves without surgery, so the first step is a clear diagnosis, with scans only when they are needed.' },
      { q: 'Do patients from Kathmandu, Pokhara and other cities visit the clinic?', a: 'Yes. Many patients travel to Bharatpur, Chitwan from Kathmandu, Pokhara and other parts of Nepal, especially for joint replacement and fracture surgery. Contact the clinic before you travel so that scans and records can be reviewed first.' },
      { q: 'What conditions does an orthopedic surgeon treat?', a: 'An orthopedic surgeon treats conditions affecting the musculoskeletal system including bones, joints, ligaments, tendons, muscles, and nerves. Common conditions include arthritis, fractures, sports injuries, back pain, and joint disorders.' },
      { q: 'When should I see an orthopedic surgeon?', a: 'You should consider seeing an orthopedic surgeon if you have persistent joint or bone pain, limited mobility, recurrent injuries, or conditions that have not improved with conservative treatment.' },
      { q: 'Do I need a referral to see an orthopedic surgeon?', a: 'While many patients can book directly, it is recommended to check with your insurance provider. Dr. Kshiteez Puri accepts both referred and self-referred patients.' },
      { q: 'What should I bring to my first orthopedic consultation?', a: 'Bring your identification, any relevant medical records, previous X-rays or MRI scans, a list of your current medications, and information about your symptoms including when they started and what makes them better or worse.' },
    ],
  },
  {
    category: 'Knee Replacement',
    faqs: [
      { q: 'How long does a knee replacement last?', a: 'Modern knee replacements typically last 15-25 years. Longevity depends on activity level, weight, and surgical technique. Regular follow-up is recommended to monitor implant condition.' },
      { q: 'What is the recovery time for knee replacement?', a: 'Hospital stay is 2-4 days. Most patients walk with a cane by 4-6 weeks and achieve full recovery within 3-6 months. Continued improvement can occur for up to one year.' },
      { q: 'Is knee replacement surgery painful?', a: 'Pain is effectively managed with regional anesthesia, nerve blocks, and oral medications. Most patients report that post-operative pain is less severe than their pre-operative arthritis pain.' },
    ],
  },
  {
    category: 'Hip Replacement',
    faqs: [
      { q: 'How long does hip replacement surgery take?', a: 'Hip replacement surgery typically takes 1-2 hours, depending on the complexity of the case and the surgical approach used.' },
      { q: 'What activities should I avoid after hip replacement?', a: 'High-impact activities like running and contact sports are discouraged. Low-impact activities like walking, swimming, and cycling are encouraged for long-term joint health.' },
    ],
  },
  {
    category: 'Sports Injuries',
    faqs: [
      { q: 'How do I know if my sports injury requires surgery?', a: 'Not all sports injuries require surgery. Your surgeon will evaluate the specific injury, its severity, your activity level, and goals. Many injuries heal with conservative treatment including rest and physical therapy.' },
      { q: 'When can I return to sport after an injury?', a: 'Return to sport timing depends on the injury type and severity. Minor sprains may heal in 2-4 weeks while ligament reconstructions require 6-12 months of rehabilitation.' },
    ],
  },
  {
    category: 'Fractures & Trauma',
    faqs: [
      { q: 'How long does a broken bone take to heal?', a: 'Most fractures heal within 6-12 weeks. Factors affecting healing include age, nutrition, smoking status, fracture location, and severity.' },
      { q: 'Will I need surgery for my fracture?', a: 'Not all fractures require surgery. Stable fractures with good alignment can be treated with casting. Surgery is needed for unstable, displaced, or open fractures.' },
    ],
  },
  {
    category: 'Arthritis',
    faqs: [
      { q: 'Can arthritis be cured?', a: 'While arthritis cannot be cured, it can be effectively managed with appropriate treatment. Many patients achieve excellent symptom control with medications, lifestyle changes, and when necessary, surgery.' },
      { q: 'Is exercise beneficial for arthritis?', a: 'Yes, appropriate exercise strengthens muscles around affected joints, improves flexibility, and helps maintain a healthy weight. Low-impact activities are particularly beneficial.' },
    ],
  },
];

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-white text-[#171717] font-sans selection:bg-[#1a36e8] selection:text-white">
      <Navbar />
      <main id="main-content" className="pt-32">
        <section className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="text-center max-w-4xl mx-auto mb-16">
              <Reveal>
                <Label className="mb-4">FAQs</Label>
              </Reveal>
              <Reveal delay={100}>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium text-[#1a36e8] tracking-tight">Frequently Asked Questions</h1>
              </Reveal>
              <Reveal delay={200}>
                <p className="mt-6 text-gray-600 max-w-3xl mx-auto">Expert answers to common questions about orthopedic conditions, treatments, surgery, and recovery.</p>
              </Reveal>
            </div>

            <div className="max-w-4xl mx-auto space-y-12">
              {faqCategories.map((cat, i) => (
                <Reveal key={i} delay={100 + i * 50}>
                  <div>
                    <h2 className="text-2xl font-medium text-[#1a36e8] mb-6 border-b border-gray-200 pb-3">{cat.category}</h2>
                    <div className="space-y-4">
                      {cat.faqs.map((faq, j) => (
                        <div key={j} className="bg-brand-light rounded-md p-6 border border-gray-100">
                          <h3 className="text-base font-medium text-gray-900 mb-2">{faq.q}</h3>
                          <p className="text-sm text-gray-600 leading-relaxed">{faq.a}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: faqCategories.flatMap(cat => cat.faqs.map(faq => ({
                '@type': 'Question',
                name: faq.q,
                acceptedAnswer: { '@type': 'Answer', text: faq.a },
              }))),
            }),
          }}
        />

        <section className="py-16 md:py-24 bg-brand-light">
          <div className="container mx-auto px-6 max-w-4xl text-center">
            <Reveal>
              <h2 className="text-3xl md:text-4xl text-[#1a36e8] tracking-tight mb-4">Still Have Questions?</h2>
              <p className="text-gray-600 max-w-2xl mx-auto mb-8">Every patient&apos;s situation is unique. A consultation provides personalized answers specific to your condition.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="group inline-flex items-center justify-center gap-3 rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-neutral-800 hover:scale-105">
                  Book a Consultation
                  <span className="h-2 w-2 rounded-full bg-white transition-transform duration-300 group-hover:scale-150" />
                </Link>
                <a href="tel:+9779866366061" className="inline-flex items-center justify-center rounded-full border border-gray-200 bg-white px-6 py-3 text-sm font-medium text-gray-700 transition-colors hover:border-[#1a36e8]/25 hover:text-[#1a36e8]">Call +977 9866366061</a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <JsonLd
        data={[
          breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'FAQs', path: '/faq' }]),
          pageLd({ kind: 'WebPage', path: '/faq', name: 'Frequently asked questions', description: 'Answers to common questions about orthopedic care and treatment.' }),
        ]}
      />

      <Footer />
    </div>
  );
}
