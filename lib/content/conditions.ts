export interface ConditionPage {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  summary: string;
  introParagraphs: string[];
  sections: { heading: string; content: string[] }[];
  faqs: { q: string; a: string }[];
  relatedServices: string[];
  relatedSymptoms: string[];
  treatments: string[];
  recovery: string;
  ctaText: string;
}

export const conditions: Record<string, ConditionPage> = {
  'osteoarthritis': {
    slug: 'osteoarthritis',
    title: 'Osteoarthritis',
    metaTitle: 'Osteoarthritis Treatment Nepal | Dr. Kshiteez Puri',
    metaDescription: 'Expert osteoarthritis treatment in Nepal. Learn about causes, symptoms, and treatment options for knee, hip, and hand osteoarthritis from Dr. Kshiteez Puri.',
    h1: 'Osteoarthritis — Causes, Symptoms & Treatment',
    summary: 'Osteoarthritis is the most common form of arthritis, caused by progressive wear of articular cartilage. It commonly affects the knees, hips, hands, and spine.',
    introParagraphs: [
      'Osteoarthritis (OA) is a degenerative joint disease characterized by the breakdown of articular cartilage, the smooth tissue that covers the ends of bones where they form a joint.',
      'As cartilage wears away, bone rubs against bone, causing pain, stiffness, and reduced mobility. OA typically develops gradually over years and is more common in older adults.',
      'While there is no cure for osteoarthritis, effective treatments are available to manage symptoms, maintain joint function, and improve quality of life.',
    ],
    sections: [
      {
        heading: 'What Causes Osteoarthritis?',
        content: [
          'Primary osteoarthritis is age-related and results from cumulative wear and tear on joints over time. Risk factors include advancing age, obesity, genetics, and joint overuse.',
          'Secondary osteoarthritis develops following joint injury, fracture, ligament damage, or conditions like rheumatoid arthritis that damage joint structures.',
          'Biomechanical factors such as joint misalignment, muscle weakness, and abnormal joint mechanics can accelerate cartilage wear.',
        ],
      },
      {
        heading: 'Common Symptoms',
        content: [
          'Joint pain that worsens with activity and improves with rest. Pain may become more constant as the condition progresses.',
          'Stiffness, particularly in the morning or after periods of inactivity, typically lasting less than 30 minutes.',
          'Swelling around affected joints, reduced range of motion, and a grating sensation (crepitus) with joint movement.',
          'Bone spurs (osteophytes) may develop around affected joints, causing visible enlargement and additional discomfort.',
        ],
      },
      {
        heading: 'Diagnosis',
        content: [
          'Diagnosis is based on medical history, physical examination, and imaging studies. X-rays typically show joint space narrowing, osteophyte formation, and subchondral bone changes.',
          'MRI may be used to assess cartilage status and rule out other causes of joint pain. Laboratory tests help exclude inflammatory arthritis.',
        ],
      },
      {
        heading: 'Treatment Options',
        content: [
          'Conservative management includes weight loss, physical therapy, exercise, and activity modification. These measures reduce joint loading and strengthen supporting muscles.',
          'Medications include acetaminophen, NSAIDs, and topical analgesics. Corticosteroid injections provide temporary relief for flare-ups.',
          'Viscosupplementation (hyaluronic acid injections) may provide lubrication and cushioning in knee osteoarthritis.',
          'When conservative measures fail, joint replacement surgery offers excellent long-term outcomes for advanced OA.',
        ],
      },
    ],
    faqs: [
      { q: 'Can osteoarthritis be reversed?', a: 'Osteoarthritis cannot be reversed, but its progression can be slowed through weight management, exercise, and activity modification. Symptom management is highly effective.' },
      { q: 'Is exercise good for osteoarthritis?', a: 'Yes, appropriate exercise strengthens muscles around affected joints, improves flexibility, and aids weight management. Low-impact activities like swimming, cycling, and walking are recommended.' },
      { q: 'When is surgery needed for osteoarthritis?', a: 'Surgery is considered when pain is severe, function is significantly impaired, and conservative treatments no longer provide adequate relief.' },
      { q: 'Does weather affect osteoarthritis?', a: 'Many patients report increased pain with cold, damp weather. While the mechanism is not fully understood, barometric pressure changes may affect joint pressure and pain sensitivity.' },
    ],
    relatedServices: ['knee-replacement', 'hip-replacement', 'arthritis-treatment'],
    relatedSymptoms: ['knee-pain', 'hip-pain', 'joint-swelling', 'stiff-knee'],
    treatments: ['Weight management', 'Physical therapy', 'Medications (NSAIDs)', 'Joint injections', 'Activity modification', 'Joint replacement when indicated'],
    recovery: 'Osteoarthritis management is long-term. Most patients achieve good symptom control with conservative measures. Surgical recovery depends on the procedure.',
    ctaText: 'Living with osteoarthritis does not mean living with constant pain. Learn about your treatment options.',
  },
  'rheumatoid-arthritis': {
    slug: 'rheumatoid-arthritis',
    title: 'Rheumatoid Arthritis',
    metaTitle: 'Rheumatoid Arthritis Treatment Nepal | Dr. Kshiteez Puri',
    metaDescription: 'Learn about rheumatoid arthritis causes, symptoms, and treatment options from Dr. Kshiteez Puri in Nepal. Comprehensive care for inflammatory joint conditions.',
    h1: 'Rheumatoid Arthritis — Understanding & Managing the Condition',
    summary: 'Rheumatoid arthritis is a chronic autoimmune inflammatory condition that primarily affects joints, causing pain, swelling, stiffness, and potential joint damage.',
    introParagraphs: [
      'Rheumatoid arthritis (RA) is a systemic autoimmune disease where the immune system mistakenly attacks the synovium, the lining of the membranes that surround joints.',
      'This inflammatory process causes joint pain, swelling, warmth, and stiffness. Over time, chronic inflammation can lead to joint erosion, deformity, and loss of function.',
      'Early diagnosis and treatment are essential for controlling inflammation, preventing joint damage, and maintaining quality of life.',
    ],
    sections: [
      {
        heading: 'Symptoms of Rheumatoid Arthritis',
        content: [
          'Joint pain, swelling, and warmth, typically affecting multiple joints symmetrically. The small joints of the hands and feet are commonly involved.',
          'Morning stiffness lasting more than 30 minutes is characteristic. Fatigue, low-grade fever, and general malaise may accompany joint symptoms.',
          'Rheumatoid nodules may develop under the skin. Other organs including the lungs, heart, and eyes can be affected in systemic disease.',
        ],
      },
    ],
    faqs: [
      { q: 'What causes rheumatoid arthritis?', a: 'The exact cause is unknown, but a combination of genetic predisposition and environmental triggers is believed to initiate the autoimmune response.' },
      { q: 'How is rheumatoid arthritis diagnosed?', a: 'Diagnosis involves clinical examination, blood tests (rheumatoid factor, anti-CCP antibodies, inflammatory markers), and imaging studies.' },
      { q: 'Can rheumatoid arthritis be cured?', a: 'There is no cure, but modern treatments can effectively control inflammation, prevent joint damage, and maintain function. Early aggressive treatment improves outcomes.' },
    ],
    relatedServices: ['arthritis-treatment', 'knee-replacement', 'hip-replacement'],
    relatedSymptoms: ['joint-swelling', 'knee-pain', 'joint-pain'],
    treatments: ['Disease-modifying anti-rheumatic drugs (DMARDs)', 'Biologic agents', 'NSAIDs and corticosteroids', 'Physical therapy', 'Joint protection techniques', 'Surgery for advanced disease'],
    recovery: 'RA is a chronic condition requiring ongoing management. Most patients achieve good disease control with appropriate medication and lifestyle measures.',
    ctaText: 'Early treatment of rheumatoid arthritis can prevent joint damage. Schedule a consultation for proper evaluation.',
  },
  'acl-tear': {
    slug: 'acl-tear',
    title: 'ACL Tear',
    metaTitle: 'ACL Tear Treatment Nepal | Dr. Kshiteez Puri',
    metaDescription: 'Expert ACL tear treatment in Nepal by Dr. Kshiteez Puri. ACL reconstruction surgery, rehabilitation, and return-to-sport protocol in Chitwan and Kathmandu.',
    h1: 'ACL Tear — Diagnosis, Treatment & Recovery',
    summary: 'An ACL tear is a common knee injury, especially among athletes. The anterior cruciate ligament provides stability to the knee, and when torn, it can lead to instability and difficulty with pivoting activities.',
    introParagraphs: [
      'The anterior cruciate ligament (ACL) is one of the major ligaments in the knee, connecting the thigh bone to the shin bone. It provides rotational stability and prevents the shin bone from sliding forward.',
      'ACL tears typically occur during sports that involve sudden stops, changes in direction, or landing from a jump. Non-contact mechanisms account for most injuries.',
      'Treatment depends on the patient\'s age, activity level, and degree of instability. Surgical reconstruction is often recommended for active individuals.',
    ],
    sections: [
      {
        heading: 'How ACL Tears Happen',
        content: [
          'ACL injuries commonly occur during sports like football, basketball, skiing, and soccer. The classic mechanism involves a sudden deceleration combined with a change of direction or a pivoting motion.',
          'Non-contact injuries occur when landing from a jump with the knee nearly straight or when making a sudden cut. Contact injuries can result from a direct blow to the knee.',
          'Women have a higher risk of ACL tears due to differences in neuromuscular control, anatomy, and hormonal factors.',
        ],
      },
    ],
    faqs: [
      { q: 'Can an ACL tear heal without surgery?', a: 'The ACL does not typically heal on its own due to its location within the knee joint and poor blood supply. However, some patients can function well without reconstruction if they avoid pivoting sports.' },
      { q: 'How long after ACL surgery can I walk?', a: 'Most patients walk with crutches for 2-4 weeks after ACL reconstruction. Weight-bearing is gradually increased based on the type of graft and surgical technique used.' },
      { q: 'What is the success rate of ACL reconstruction?', a: 'ACL reconstruction has a high success rate of 85-95% in restoring knee stability. Return to pre-injury sport levels depends on rehabilitation quality and patient factors.' },
    ],
    relatedServices: ['sports-injury-treatment', 'arthroscopy'],
    relatedSymptoms: ['knee-pain', 'joint-swelling', 'clicking-knee'],
    treatments: ['Surgical reconstruction', 'Pre-operative rehabilitation', 'Post-operative physical therapy', 'Bracing', 'Graduated return-to-sport protocol'],
    recovery: 'Recovery from ACL reconstruction takes 6-12 months. The first 6 weeks focus on regaining range of motion and quadriceps control. Sport-specific training begins at 4-6 months.',
    ctaText: 'An ACL tear can significantly impact your active lifestyle. Get expert evaluation to determine the best treatment plan.',
  },
  'meniscus-tear': {
    slug: 'meniscus-tear',
    title: 'Meniscus Tear',
    metaTitle: 'Meniscus Tear Treatment Nepal | Dr. Kshiteez Puri',
    metaDescription: 'Expert meniscus tear treatment in Nepal by Dr. Kshiteez Puri. Meniscal repair and partial meniscectomy for knee cartilage tears in Chitwan and Kathmandu.',
    h1: 'Meniscus Tear — Causes, Diagnosis & Treatment',
    summary: 'A meniscus tear is a common knee injury involving damage to the C-shaped cartilage that cushions the knee joint. Treatment options range from conservative management to arthroscopic surgery.',
    introParagraphs: [
      'The menisci are two C-shaped pieces of cartilage in each knee that act as shock absorbers, distributing weight and providing stability during movement.',
      'Meniscus tears can occur from acute trauma, especially during twisting movements, or from degenerative changes in older adults where the cartilage has become brittle with age.',
      'Treatment depends on the type, location, and size of the tear, as well as the patient\'s age and activity level.',
    ],
    sections: [
      {
        heading: 'Types of Meniscus Tears',
        content: [
          'Bucket-handle tears: Large, displaced tears that can cause the knee to lock, preventing full extension. These often require urgent surgical treatment.',
          'Horizontal cleavage tears: Tears that run parallel to the tibial plateau, more common in older patients with degenerative changes.',
          'Radial tears: Tears that extend from the inner edge outward, disrupting the meniscus\'s ability to distribute load.',
          'Complex tears: A combination of tear patterns, typically seen in degenerative menisci.',
        ],
      },
    ],
    faqs: [
      { q: 'Do all meniscus tears require surgery?', a: 'No. Small, stable tears in the vascular zone may heal with conservative management. Tears in older patients with degenerative changes may also be managed non-operatively.' },
      { q: 'What is the recovery time after meniscus surgery?', a: 'Recovery depends on the procedure. Partial meniscectomy: 4-6 weeks. Meniscus repair: 3-6 months with protected weight-bearing.' },
      { q: 'Can I walk after meniscus surgery?', a: 'Yes, but crutches may be needed for 1-2 weeks after partial meniscectomy and longer after meniscus repair to protect the healing tissue.' },
    ],
    relatedServices: ['arthroscopy', 'sports-injury-treatment', 'knee-replacement'],
    relatedSymptoms: ['knee-pain', 'clicking-knee', 'joint-swelling'],
    treatments: ['Conservative management', 'Physical therapy', 'Arthroscopic partial meniscectomy', 'Arthroscopic meniscal repair', 'Activity modification'],
    recovery: 'Partial meniscectomy recovery is 4-6 weeks. Meniscus repair requires 3-6 months with initial protected weight-bearing and gradual rehabilitation.',
    ctaText: 'A meniscus tear can cause persistent knee problems if not treated appropriately. Get an accurate diagnosis and treatment plan.',
  },
  'frozen-shoulder': {
    slug: 'frozen-shoulder',
    title: 'Frozen Shoulder (Adhesive Capsulitis)',
    metaTitle: 'Frozen Shoulder Treatment Nepal | Dr. Kshiteez Puri',
    metaDescription: 'Expert frozen shoulder treatment in Nepal by Dr. Kshiteez Puri. Management of adhesive capsulitis with physical therapy, injections, and mobilization techniques.',
    h1: 'Frozen Shoulder — Causes, Symptoms & Treatment',
    summary: 'Frozen shoulder, also known as adhesive capsulitis, is a condition characterized by progressive stiffness and pain in the shoulder joint, often developing gradually over months.',
    introParagraphs: [
      'Frozen shoulder occurs when the shoulder capsule thickens and tightens around the shoulder joint, restricting its movement. The condition typically progresses through three stages.',
      'It most commonly affects people between 40 and 60 years old and is more frequent in women. People with diabetes have a significantly higher risk.',
      'While frozen shoulder can be frustrating due to its prolonged course, most patients eventually recover with appropriate treatment.',
    ],
    sections: [
      {
        heading: 'The Three Stages of Frozen Shoulder',
        content: [
          'Freezing stage: Pain increases and the shoulder starts losing range of motion. This stage lasts 2-9 months.',
          'Frozen stage: Pain may decrease, but stiffness remains or worsens. Daily activities become difficult. This stage lasts 4-12 months.',
          'Thawing stage: Range of motion gradually improves. This stage can last 5-24 months.',
        ],
      },
    ],
    faqs: [
      { q: 'How long does frozen shoulder last?', a: 'Frozen shoulder typically resolves within 1-3 years, but the duration varies. Early treatment can help shorten the course.' },
      { q: 'What treatments help frozen shoulder?', a: 'Physical therapy, home exercises, corticosteroid injections, heat application, and in persistent cases, hydrodilatation or arthroscopic release.' },
      { q: 'Is frozen shoulder related to diabetes?', a: 'Yes, people with diabetes have a significantly higher risk of developing frozen shoulder, and it tends to be more severe and longer-lasting.' },
    ],
    relatedServices: ['sports-injury-treatment', 'arthritis-treatment'],
    relatedSymptoms: ['shoulder-pain'],
    treatments: ['Physical therapy', 'Stretching exercises', 'Corticosteroid injections', 'Heat therapy', 'Hydrodilatation', 'Arthroscopic release (rare)'],
    recovery: 'Frozen shoulder typically resolves within 1-3 years. Regular stretching and physical therapy help maintain range of motion and may speed recovery.',
    ctaText: 'Shoulder stiffness that limits your daily activities deserves evaluation. Get a personalized treatment plan for your frozen shoulder.',
  },
};
