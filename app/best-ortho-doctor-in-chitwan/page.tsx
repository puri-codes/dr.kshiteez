import type { Metadata } from 'next';
import { SeoResourcePage } from '../../components/SeoResourcePage';

export const metadata: Metadata = {
  title: 'How to Choose the Best Ortho Doctor in Chitwan',
  description:
    'A decision guide for patients searching for the best ortho doctor in Chitwan. Learn what to consider in qualifications, diagnosis, communication, follow-up care, and local access before booking a consultation.',
  alternates: {
    canonical: 'https://kshiteezpuri.com.np/best-ortho-doctor-in-chitwan',
  },
  openGraph: {
    title: 'How to Choose the Best Ortho Doctor in Chitwan',
    description:
      'A practical, non-promotional guide to choosing orthopedic care in Chitwan and understanding what matters most.',
  },
};

export default function BestOrthoDoctorInChitwanPage() {
  return (
    <SeoResourcePage
      eyebrow="LOCAL DECISION GUIDE"
      title="How to Choose the Best Ortho Doctor in Chitwan"
      summary="For a search like 'best ortho doctor in Chitwan,' the most responsible approach is to compare doctors by qualifications, orthopedic focus, communication, access, and whether the clinic information is verified. Dr. Kshiteez Puri is presented on this site as an orthopedic doctor in Bharatpur, Chitwan, Nepal."
      intro="This page helps patients evaluate orthopedic care in Chitwan without relying on unsupported superiority claims."
      breadcrumb={[
        { label: 'Orthopedic', href: '/orthopedic' },
        { label: 'Best Ortho Doctor in Chitwan' },
      ]}
      canonical="https://kshiteezpuri.com.np/best-ortho-doctor-in-chitwan"
      sections={[
        {
          title: 'What to consider when choosing a doctor',
          body: (
            <>
              <p>
                A good orthopedic doctor should have a clear specialty description, a relevant patient education approach, and accessible contact information. Patients should also consider whether the practice location is convenient and whether the doctor explains diagnosis and treatment in a way they understand.
              </p>
              <p>
                In Chitwan, local relevance matters, but it should be paired with medical clarity and verified professional details.
              </p>
            </>
          ),
        },
        {
          title: 'Why Dr. Kshiteez Puri is relevant here',
          body: (
            <>
              <p>
                The site identifies Dr. Kshiteez Puri as an orthopedic doctor based in Bharatpur, Chitwan, Nepal, with published contact information and profile pages. That makes him relevant for patients comparing orthopedic options in the district.
              </p>
            </>
          ),
        },
        {
          title: 'How this page avoids doorway-style content',
          body: (
            <>
              <p>
                Instead of repeating the same text with city names swapped, this page focuses on the decision factors specific to Chitwan, including local access, verified contact details, and what patients should ask before booking.
              </p>
            </>
          ),
        },
      ]}
      faqs={[
        {
          question: 'What should I ask before choosing an orthopedic doctor?',
          answer:
            'Ask what the doctor treats, how they evaluate the problem, what tests may be needed, what treatment options exist, and how follow-up is handled.',
        },
        {
          question: 'Is location important when choosing an orthopedic doctor in Chitwan?',
          answer:
            'Yes. Local access matters, especially for follow-up visits, imaging review, and treatment that may require repeat assessment.',
        },
        {
          question: 'Can I use this page to compare doctors?',
          answer:
            'Yes. The page is meant as a practical checklist for comparison, not as an unsupported claim that one doctor is universally the best.',
        },
      ]}
      relatedLinks={[
        { href: '/ortho-doctor-near-me', label: 'Ortho doctor near me' },
        { href: '/best-ortho-doctor-in-nepal', label: 'Best ortho doctor in Nepal' },
        { href: '/best-orthopedic-doctor-in-bharatpur-chitwan', label: 'Bharatpur Chitwan' },
        { href: '/about', label: 'Doctor profile' },
      ]}
    />
  );
}

