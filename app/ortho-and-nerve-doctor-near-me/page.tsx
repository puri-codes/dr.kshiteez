import type { Metadata } from 'next';
import { SeoResourcePage } from '../../components/SeoResourcePage';

export const metadata: Metadata = {
  title: 'Ortho and Nerve Doctor Near Me',
  description:
    'Searching for an ortho and nerve doctor near you? Learn how orthopedic doctors evaluate nerve-related symptoms, when another specialist may be needed, and how to prepare for a consultation in Nepal.',
  alternates: {
    canonical: 'https://kshiteezpuri.com.np/ortho-and-nerve-doctor-near-me',
  },
  openGraph: {
    title: 'Ortho and Nerve Doctor Near Me',
    description:
      'A practical guide to orthopedic evaluation of nerve-related symptoms, red flags, and appointment preparation.',
  },
};

export default function OrthoAndNerveDoctorNearMePage() {
  return (
    <SeoResourcePage
      eyebrow="ORTHO + NERVE SYMPTOMS"
      title="Ortho and Nerve Doctor Near Me"
      summary="Numbness, tingling, weakness, or radiating pain can come from nerves, joints, the spine, or surrounding soft tissues. An orthopedic doctor can evaluate many musculoskeletal causes of these symptoms, but some patients may also need neurological or emergency assessment depending on the pattern and severity."
      intro="This page helps patients understand the difference between musculoskeletal problems that an orthopedic doctor often evaluates and symptoms that need a different type of specialist."
      breadcrumb={[
        { label: 'Orthopedic', href: '/orthopedic' },
        { label: 'Ortho and Nerve Doctor Near Me' },
      ]}
      canonical="https://kshiteezpuri.com.np/ortho-and-nerve-doctor-near-me"
      sections={[
        {
          title: 'Can an orthopedic doctor evaluate nerve-related symptoms?',
          body: (
            <>
              <p>
                Yes, an orthopedic doctor can evaluate nerve-related symptoms when they may be caused by the spine, joint compression, injury, swelling, or other musculoskeletal problems. That includes pain that travels into the arm or leg, numbness related to back problems, or weakness after injury.
              </p>
              <p>
                The goal is to determine whether the symptoms are orthopedic, need a different specialist, or require urgent assessment.
              </p>
            </>
          ),
        },
        {
          title: 'When another specialist may be needed',
          body: (
            <>
              <p>
                If symptoms suggest a primary neurological disorder, stroke, progressive severe weakness, loss of bladder or bowel control, or another urgent medical problem, a different specialist or emergency care may be more appropriate. Orthopedic evaluation should not delay urgent assessment when red flags are present.
              </p>
            </>
          ),
        },
        {
          title: 'What patients should describe clearly',
          body: (
            <>
              <ul className="list-disc pl-5 space-y-2">
                <li>Where the pain or numbness starts and where it travels</li>
                <li>Whether there is weakness, tingling, or reduced grip or walking ability</li>
                <li>What movement makes the symptoms worse or better</li>
                <li>Whether there was a fall, twist, or direct injury</li>
                <li>How long the symptoms have been present</li>
              </ul>
            </>
          ),
        },
      ]}
      faqs={[
        {
          question: 'What symptoms may need urgent attention?',
          answer:
            'Severe weakness, sudden loss of function, major trauma, bowel or bladder changes, or rapidly worsening pain should be assessed urgently rather than waiting for a routine appointment.',
        },
        {
          question: 'Do nerve symptoms always mean a nerve disease?',
          answer:
            'No. Nerve-like symptoms can come from the spine, joint swelling, injury, or compression from nearby tissues, so the cause needs proper evaluation.',
        },
        {
          question: 'Should I see an orthopedic doctor first?',
          answer:
            'If the symptoms started with injury, involve joints or the spine, or come with movement problems, an orthopedic doctor is often a reasonable first step. Red-flag symptoms should be assessed immediately.',
        },
      ]}
      relatedLinks={[
        { href: '/ortho-doctor-near-me', label: 'Ortho doctor near me' },
        { href: '/orthopedic', label: 'Orthopedic pillar' },
        { href: '/services/back-pain-treatment', label: 'Back pain care' },
        { href: '/contact', label: 'Contact' },
      ]}
    />
  );
}

