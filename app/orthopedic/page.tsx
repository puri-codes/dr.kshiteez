import type { Metadata } from 'next';
import { SeoResourcePage } from '../../components/SeoResourcePage';

export const metadata: Metadata = {
  title: 'Orthopedic Care in Nepal',
  description:
    'Learn what orthopedic care covers, when to see an orthopedic doctor, and how Dr. Kshiteez Puri approaches bones, joints, muscles, ligaments, tendons, fractures, sports injuries, and joint pain in Nepal.',
  alternates: {
    canonical: 'https://kshiteezpuri.com.np/orthopedic',
  },
  openGraph: {
    title: 'Orthopedic Care in Nepal',
    description:
      'A practical guide to orthopedic care, common symptoms, consultation preparation, and treatment pathways.',
  },
};

export default function OrthopedicPage() {
  return (
    <SeoResourcePage
      eyebrow="ORTHOPEDIC PILLAR"
      title="Orthopedic Care in Nepal"
      summary="Orthopedics focuses on the diagnosis and treatment of problems affecting bones, joints, muscles, ligaments, tendons, and related movement structures. If you have pain, stiffness, swelling, injury, or trouble moving normally, an orthopedic doctor can help determine the cause and the right next step."
      intro="This pillar page organizes the main orthopedic topics covered on the site so patients can quickly understand when to seek care, what conditions are commonly evaluated, and how the consultation process works."
      breadcrumb={[
        { label: 'Orthopedic' },
      ]}
      canonical="https://kshiteezpuri.com.np/orthopedic"
      sections={[
        {
          title: 'What orthopedics covers',
          body: (
            <>
              <p>
                Orthopedics is the medical specialty that evaluates and treats problems involving the musculoskeletal system. That includes bones, joints, muscles, ligaments, tendons, and the structures that support movement and stability.
              </p>
              <p>
                Common reasons patients seek orthopedic care include joint pain, sports injuries, fractures, stiffness, swelling, deformity, and pain that limits walking, work, or daily activities.
              </p>
            </>
          ),
        },
        {
          title: 'When to see an orthopedic doctor',
          body: (
            <>
              <p>
                A consultation is appropriate when pain persists, function is reduced, an injury is not improving, or symptoms interfere with normal movement. Urgent care may be needed after major trauma, visible deformity, inability to bear weight, or severe swelling with significant pain.
              </p>
              <p>
                The site already presents Dr. Kshiteez Puri as an orthopedic surgeon in Bharatpur, Chitwan, Nepal, so patients in the region can use the contact details on the site to arrange a consultation.
              </p>
            </>
          ),
        },
        {
          title: 'How consultation usually works',
          body: (
            <>
              <p>
                Orthopedic evaluation typically begins with history, physical examination, and a discussion of symptoms, injury timing, movement limits, and prior treatment. Imaging or other tests may be considered when clinically appropriate.
              </p>
              <p>
                Good orthopedic care explains the condition in plain language, outlines conservative and procedural options, and helps patients make informed choices.
              </p>
            </>
          ),
        },
        {
          title: 'Relevant services and conditions',
          body: (
            <>
              <ul className="list-disc pl-5 space-y-2">
                <li>Knee replacement and hip replacement information on the services pages</li>
                <li>Fracture management and trauma care</li>
                <li>Sports injury treatment and arthroscopy</li>
                <li>Arthritis care and spine or back pain evaluation</li>
                <li>Symptom pages for knee pain, hip pain, shoulder pain, back pain, neck pain, and joint swelling</li>
              </ul>
            </>
          ),
        },
      ]}
      faqs={[
        {
          question: 'What does an orthopedic doctor treat?',
          answer:
            'An orthopedic doctor treats conditions involving bones, joints, muscles, ligaments, tendons, fractures, sports injuries, arthritis, and other musculoskeletal problems that affect movement or cause pain.',
        },
        {
          question: 'When should I see an orthopedic doctor?',
          answer:
            'You should seek orthopedic evaluation when pain lasts, swelling persists, movement becomes limited, or an injury does not improve as expected. Sudden deformity, major trauma, or inability to bear weight should be assessed urgently.',
        },
        {
          question: 'What should I bring to an orthopedic appointment?',
          answer:
            'Bring previous reports, imaging if available, a list of symptoms, medicines you take, and a short timeline of when the problem started and how it has changed.',
        },
      ]}
      relatedLinks={[
        { href: '/ortho-doctor-near-me', label: 'Ortho doctor near me' },
        { href: '/ortho-and-nerve-doctor-near-me', label: 'Ortho and nerve doctor near me' },
        { href: '/services', label: 'Services' },
        { href: '/about', label: 'Doctor profile' },
      ]}
    />
  );
}

