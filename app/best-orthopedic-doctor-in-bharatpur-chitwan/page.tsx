import type { Metadata } from 'next';
import { SeoResourcePage } from '../../components/SeoResourcePage';

export const metadata: Metadata = {
  title: 'Best Orthopedic Doctor in Bharatpur, Chitwan',
  description:
    'A local guide for patients searching for the best orthopedic doctor in Bharatpur, Chitwan. Learn what to expect from orthopedic care, when to seek urgent attention, and how to use verified contact and location details.',
  alternates: {
    canonical: 'https://kshiteezpuri.com.np/best-orthopedic-doctor-in-bharatpur-chitwan',
  },
  openGraph: {
    title: 'Best Orthopedic Doctor in Bharatpur, Chitwan',
    description:
      'A Bharatpur-focused orthopedic decision guide built around verified local information and patient needs.',
  },
};

export default function BestOrthopedicDoctorInBharatpurChitwanPage() {
  return (
    <SeoResourcePage
      eyebrow="BHARATPUR LOCAL SEO"
      title="Best Orthopedic Doctor in Bharatpur, Chitwan"
      summary="For people searching in Bharatpur, Chitwan, the most useful page is one that confirms the clinic location, explains the orthopedic problem in plain language, and helps the patient decide whether consultation is needed now or later. Dr. Kshiteez Puri is presented on this site as an orthopedic doctor in Bharatpur, Chitwan, Nepal."
      intro="This page uses the exact geographic relationship Bharatpur, Chitwan, Nepal while keeping the content practical and non-promotional."
      breadcrumb={[
        { label: 'Orthopedic', href: '/orthopedic' },
        { label: 'Best Orthopedic Doctor in Bharatpur, Chitwan' },
      ]}
      canonical="https://kshiteezpuri.com.np/best-orthopedic-doctor-in-bharatpur-chitwan"
      sections={[
        {
          title: 'Why Bharatpur-specific relevance matters',
          body: (
            <>
              <p>
                For local searchers, a nearby orthopedic doctor can make follow-up easier, especially when the condition may require repeat visits, review of imaging, or ongoing treatment. Verified location information matters more than broad marketing language.
              </p>
            </>
          ),
        },
        {
          title: 'What to expect from a consultation',
          body: (
            <>
              <p>
                Patients should expect a history review, a physical examination, and a discussion of whether imaging, medication, exercise, bracing, or other treatment is appropriate. The visit should clarify the diagnosis and next steps rather than simply provide a label.
              </p>
            </>
          ),
        },
        {
          title: 'How Dr. Kshiteez Puri fits the search intent',
          body: (
            <>
              <p>
                The website already lists Dr. Kshiteez Puri with contact details, location in Bharatpur 44200, Chitwan, and an orthopedic profile. Those verified details make the page useful for patients searching locally in Bharatpur.
              </p>
            </>
          ),
        },
      ]}
      faqs={[
        {
          question: 'When should orthopedic pain be treated urgently?',
          answer:
            'Urgent assessment is appropriate after major injury, visible deformity, inability to bear weight, severe swelling, or symptoms that are rapidly getting worse.',
        },
        {
          question: 'Is Bharatpur the same as Chitwan?',
          answer:
            'Bharatpur is a city in Chitwan District, Nepal, so it is reasonable to use both place names together when the clinic location supports it.',
        },
        {
          question: 'What if I only need an initial evaluation?',
          answer:
            'An initial consultation can still be valuable because it helps determine whether the problem is orthopedic, whether tests are needed, and whether treatment should be conservative or procedural.',
        },
      ]}
      relatedLinks={[
        { href: '/ortho-doctor-near-me', label: 'Ortho doctor near me' },
        { href: '/best-ortho-doctor-in-chitwan', label: 'Chitwan guide' },
        { href: '/about', label: 'About' },
        { href: '/contact', label: 'Contact' },
      ]}
    />
  );
}

