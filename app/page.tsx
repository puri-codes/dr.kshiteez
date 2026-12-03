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
import { Label } from '../components/Label';
import Link from 'next/link';

// Cached and refreshed at most once a minute; admin saves refresh it immediately.
export const revalidate = 60;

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
      <main id="main-content">
        <Hero />
        <About />
        <Expertise />
        <Experience />

        {/* Content Hubs Section */}
        <section className="py-28 md:py-40 bg-[#F5F7FA]">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
              <div className="lg:col-span-4 lg:sticky lg:top-32 lg:self-start">
                <Reveal>
                  <Label className="mb-6">EXPLORE — ORTHOPEDIC RESOURCES</Label>
                </Reveal>
                <Reveal delay={100}>
                  <h2 className="text-4xl md:text-6xl text-[#1a36e8] tracking-tight">
                    Everything You Need to Know
                  </h2>
                </Reveal>
                <Reveal delay={200}>
                  <p className="mt-6 text-lg text-gray-700 leading-relaxed max-w-md">
                    Comprehensive information about orthopedic conditions, treatments, recovery, and patient education.
                  </p>
                </Reveal>
              </div>

              <ul className="lg:col-span-8 border-t border-gray-900/20">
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
                  <li key={i} className="border-b border-gray-900/20">
                    <Link
                      href={item.href}
                      className="group grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-6 md:py-7 transition-colors md:grid-cols-[minmax(0,14rem)_1fr_auto]"
                    >
                      <h3 className="text-2xl md:text-[1.7rem] leading-tight text-gray-900 transition-all duration-300 group-hover:translate-x-2 group-hover:text-[#1a36e8]">{item.title}</h3>
                      <span className="flex flex-col items-end text-sm font-medium text-gray-600 md:order-3 md:min-w-28">
                        {item.count}
                        <span className="mt-1 text-[#1a36e8] transition-transform duration-300 group-hover:translate-x-1">Explore &rarr;</span>
                      </span>
                      <p className="col-span-2 text-[0.98rem] leading-relaxed text-gray-700 md:col-span-1 md:order-2 md:max-w-md">{item.desc}</p>
                    </Link>
                  </li>
                ))}
              </ul>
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
