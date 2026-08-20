import type { Metadata } from 'next';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { Expertise } from '../components/Expertise';
import { Blogs } from '../components/Blogs';
import { Experience } from '../components/Experience';
import { Contact } from '../components/Contact';
import { Footer } from '../components/Footer';
import { getFeaturedBlogPosts } from '../lib/blog';
import { Reveal } from '../components/Reveal';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Dr. Kshiteez Puri — Orthopedic Surgeon Nepal | Bone & Joint Specialist',
  description:
    'Dr. Kshiteez Puri — Orthopedic Surgeon in Nepal and Kathmandu. Specializing in knee replacement, hip replacement, sports injury treatment, fracture care, arthritis and back pain management. Consultations in Chitwan, Kathmandu, and online across Nepal.',
  openGraph: {
    title: 'Dr. Kshiteez Puri — Orthopedic Surgeon Nepal',
    description:
      'Expert orthopedic care in Nepal. Knee replacement, hip replacement, sports injury treatment, fracture care, arthritis and back pain management.',
  },
  alternates: {
    canonical: 'https://kshiteezpuri.com.np',
  },
};

export default async function Page() {
  const featuredPosts = await getFeaturedBlogPosts(3);

  return (
    <div className="min-h-screen bg-white text-[#171717] font-sans selection:bg-[#1a36e8] selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Expertise />
        <Experience />

        {/* Content Hubs Section */}
        <section className="py-24 md:py-32 bg-white">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="text-center mb-16">
              <Reveal>
                <p className="text-sm font-medium text-gray-500 uppercase tracking-widest mb-4">
                  EXPLORE — ORTHOPEDIC RESOURCES
                </p>
              </Reveal>
              <Reveal delay={100}>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium text-[#1a36e8] tracking-tight">
                  Everything You Need to Know
                </h2>
              </Reveal>
              <Reveal delay={200}>
                <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
                  Comprehensive information about orthopedic conditions, treatments, recovery, and patient education.
                </p>
              </Reveal>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { title: 'Services', desc: 'Knee replacement, hip replacement, sports injuries, fracture care and more.', href: '/services', count: '8 Services' },
                { title: 'Orthopedic', desc: 'A pillar guide to orthopedics, symptoms, consultations, and treatment pathways.', href: '/orthopedic', count: 'Pillar' },
                { title: 'Conditions', desc: 'Osteoarthritis, ACL tears, meniscus tears, frozen shoulder & more.', href: '/conditions', count: '5 Conditions' },
                { title: 'Symptoms', desc: 'Knee pain, hip pain, shoulder pain, back pain & joint swelling.', href: '/symptoms', count: '6 Symptoms' },
                { title: 'Recovery', desc: 'Recovery guides for surgery, rehabilitation and fracture healing.', href: '/recovery', count: '4 Guides' },
                { title: 'Ortho Doctor Near Me', desc: 'Local-search guidance for patients looking for an orthopedic doctor nearby.', href: '/ortho-doctor-near-me', count: 'Local' },
                { title: 'Chitwan Guide', desc: 'How to choose an orthopedic doctor in Chitwan using verified information.', href: '/best-ortho-doctor-in-chitwan', count: 'Local' },
                { title: 'FAQs', desc: 'Answers to common questions about orthopedic care and treatment.', href: '/faq', count: '20+ Questions' },
                { title: 'Patient Guides', desc: 'Preparation, nutrition, pain management and home recovery tips.', href: '/patient-guides', count: '8 Guides' },
                { title: 'Blogs', desc: 'Clinical articles and educational posts on orthopedic care.', href: '/blogs', count: 'Articles' },
                { title: 'About', desc: 'Learn about Dr. Kshiteez Puri, qualifications and approach.', href: '/about', count: 'Profile' },
              ].map((item, i) => (
                <Reveal key={i} delay={100 + i * 50}>
                  <Link href={item.href} className="block h-full group">
                    <div className="bg-brand-light/30 rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md hover:border-[#1a36e8]/20 transition-all duration-300 h-full">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-base font-semibold text-gray-900 group-hover:text-[#1a36e8] transition-colors">{item.title}</h3>
                        <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">{item.count}</span>
                      </div>
                      <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                      <span className="inline-flex items-center gap-1 mt-3 text-xs font-semibold text-[#1a36e8] group-hover:gap-2 transition-all">Explore &rarr;</span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <Blogs posts={featuredPosts} />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
