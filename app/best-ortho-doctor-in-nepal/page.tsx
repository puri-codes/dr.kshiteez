import type { Metadata } from 'next';
import { SeoResourcePage } from '../../components/SeoResourcePage';

export const metadata: Metadata = {
  title: 'How to Choose the Best Ortho Doctor in Nepal',
  description:
    'A national guide for patients searching for the best ortho doctor in Nepal. Learn how to compare orthopedic specialists by credentials, treatment approach, consultation quality, and follow-up support.',
  alternates: {
    canonical: 'https://kshiteezpuri.com.np/best-ortho-doctor-in-nepal',
  },
  openGraph: {
    title: 'How to Choose the Best Ortho Doctor in Nepal',
    description:
      'A guide to evaluating orthopedic care in Nepal using factual, patient-focused criteria.',
  },
};

export default function BestOrthoDoctorInNepalPage() {
  return (
    <SeoResourcePage
      eyebrow="NATIONAL DECISION GUIDE"
      title="How to Choose the Best Ortho Doctor in Nepal"
      summary="When people search for the best ortho doctor in Nepal, the useful question is which orthopedic specialist fits the problem, the location, and the care pathway. A strong choice should be based on verified orthopedic training, clear communication, and a treatment plan matched to the patient’s condition."
      intro="This page gives a broader, national-level checklist that patients can use whether they are comparing care in Chitwan or elsewhere in Nepal."
      breadcrumb={[
        { label: 'Orthopedic', href: '/orthopedic' },
        { label: 'Best Ortho Doctor in Nepal' },
      ]}
      canonical="https://kshiteezpuri.com.np/best-ortho-doctor-in-nepal"
      sections={[
        {
          title: 'What matters most in Nepal',
          body: (
            <>
              <p>
                Patients should look for an orthopedic doctor whose profile clearly states their specialty, location, and contact details. The right doctor should also explain whether the condition is best handled locally, through follow-up care, or with referral to another service.
              </p>
            </>
          ),
        },
        {
          title: 'When a second opinion can help',
          body: (
            <>
              <p>
                A second opinion may be useful when the diagnosis is unclear, surgery is being considered, symptoms are not improving as expected, or the patient wants to understand non-surgical alternatives. Good orthopedic care supports informed decision-making.
              </p>
            </>
          ),
        },
        {
          title: 'Using the site information',
          body: (
            <>
              <p>
                Dr. Kshiteez Puri is presented on this site as an orthopedic surgeon in Nepal with a Bharatpur, Chitwan base. That makes him part of the broader national search landscape for orthopedic care while keeping the location facts grounded in the website itself.
              </p>
            </>
          ),
        },
      ]}
      faqs={[
        {
          question: 'How do I compare orthopedic doctors in Nepal?',
          answer:
            'Compare the doctor’s verified training, specialty focus, treatment options, communication style, and how clearly the clinic location and contact details are presented.',
        },
        {
          question: 'Should I choose a doctor only by search rankings?',
          answer:
            'No. Search visibility can help you discover doctors, but the actual choice should be based on credentials, suitability for the condition, and verified clinical information.',
        },
        {
          question: 'Does this page claim one doctor is the best in Nepal?',
          answer:
            'No. It is a decision guide that helps patients choose responsibly without making unsupported superiority claims.',
        },
      ]}
      relatedLinks={[
        { href: '/orthopedic', label: 'Orthopedic pillar' },
        { href: '/best-ortho-doctor-in-chitwan', label: 'Chitwan guide' },
        { href: '/about', label: 'About' },
        { href: '/contact', label: 'Contact' },
      ]}
    />
  );
}

