import type { Metadata } from 'next';
import { SeoResourcePage } from '../../components/SeoResourcePage';

export const metadata: Metadata = {
  title: 'Ortho Doctor Near Me',
  description:
    'Looking for an ortho doctor near you? Learn when to book an orthopedic consultation, what symptoms to discuss, and how Dr. Kshiteez Puri is presented on the site as an orthopedic doctor in Bharatpur, Chitwan.',
  alternates: {
    canonical: 'https://kshiteezpuri.com.np/ortho-doctor-near-me',
  },
  openGraph: {
    title: 'Ortho Doctor Near Me',
    description:
      'A patient-friendly guide to finding an orthopedic doctor, preparing for a visit, and understanding common orthopedic symptoms.',
  },
};

export default function OrthoDoctorNearMePage() {
  return (
    <SeoResourcePage
      eyebrow="LOCAL SEARCH"
      title="Ortho Doctor Near Me"
      summary="If you are searching for an orthopedic doctor nearby, the most useful next step is to match your symptoms with the right specialist, confirm the clinic location, and prepare a clear description of the problem. Dr. Kshiteez Puri is presented on this site as an orthopedic doctor in Bharatpur, Chitwan, Nepal."
      intro="This page is designed for patients who know they need an orthopedic opinion but want a clear explanation of what the visit is for and how to choose a doctor."
      breadcrumb={[
        { label: 'Orthopedic', href: '/orthopedic' },
        { label: 'Ortho Doctor Near Me' },
      ]}
      canonical="https://kshiteezpuri.com.np/ortho-doctor-near-me"
      sections={[
        {
          title: 'What an orthopedic doctor helps with',
          body: (
            <>
              <p>
                Orthopedic doctors evaluate pain, injury, stiffness, swelling, deformity, weakness, and loss of mobility related to the musculoskeletal system. That can include the knee, hip, shoulder, spine, hand, foot, and other joints.
              </p>
              <p>
                If symptoms are limiting daily life or not improving with basic care, an orthopedic consultation can help clarify the cause and next steps.
              </p>
            </>
          ),
        },
        {
          title: 'How to choose the right doctor',
          body: (
            <>
              <p>
                Choose a doctor who has a clearly described orthopedic profile, published contact details, a relevant location, and a treatment approach that matches your condition. For a local patient, proximity matters, but so does clarity of diagnosis and follow-up.
              </p>
              <p>
                The site already provides Dr. Kshiteez Puri&apos;s contact details, location, and orthopedic focus, which helps patients decide whether the visit matches their needs.
              </p>
            </>
          ),
        },
        {
          title: 'What happens during a visit',
          body: (
            <>
              <p>
                A typical orthopedic visit includes symptom review, movement testing, examination of the affected area, and discussion of whether imaging or another test is useful. The goal is to identify the source of pain or dysfunction and to avoid unnecessary treatment.
              </p>
            </>
          ),
        },
      ]}
      faqs={[
        {
          question: 'How do I know if I need an orthopedic doctor?',
          answer:
            'You may need an orthopedic doctor if pain or stiffness is persistent, an injury is not healing, your range of motion is limited, or walking and daily activity are becoming difficult.',
        },
        {
          question: 'Can I see an orthopedic doctor for joint pain?',
          answer:
            'Yes. Joint pain is one of the most common reasons to seek orthopedic care, especially when it lasts or affects mobility.',
        },
        {
          question: 'Should I bring any prior reports?',
          answer:
            'Yes. Prior X-rays, MRI reports, prescriptions, and a brief note about your symptoms can help the doctor assess the problem faster.',
        },
      ]}
      relatedLinks={[
        { href: '/orthopedic', label: 'Orthopedic pillar' },
        { href: '/about', label: 'About Dr. Kshiteez Puri' },
        { href: '/contact', label: 'Contact' },
        { href: '/symptoms', label: 'Symptoms' },
      ]}
    />
  );
}

