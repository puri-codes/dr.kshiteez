export interface SymptomPage {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  summary: string;
  introParagraphs: string[];
  sections: { heading: string; content: string[] }[];
  faqs: { q: string; a: string }[];
  possibleCauses: string[];
  whenToSeeDoctor: string[];
  relatedServices: string[];
  relatedConditions: string[];
  ctaText: string;
}

export const symptoms: Record<string, SymptomPage> = {
  'knee-pain': {
    slug: 'knee-pain',
    title: 'Knee Pain',
    metaTitle: 'Knee Pain Treatment Nepal | Dr. Kshiteez Puri',
    metaDescription: 'Expert knee pain treatment in Nepal by Dr. Kshiteez Puri. Causes, diagnosis, and treatment options for knee pain including arthritis, ligament injuries, and meniscus tears.',
    h1: 'Knee Pain — Causes, Diagnosis & Treatment',
    summary: 'Knee pain is one of the most common musculoskeletal complaints, affecting people of all ages. It can result from acute injury, chronic conditions, or overuse.',
    introParagraphs: [
      'The knee is the largest joint in the body and bears significant weight during daily activities. Knee pain can arise from any of the structures that make up the knee joint including bones, cartilage, ligaments, tendons, or bursae.',
      'The location and quality of knee pain often provide important clues about the underlying cause. Anterior knee pain suggests patellofemoral issues, while medial or lateral pain may indicate meniscal or ligament pathology.',
      'Proper diagnosis is essential for effective treatment. Dr. Kshiteez Puri provides comprehensive evaluation and management of all causes of knee pain.',
    ],
    sections: [
      {
        heading: 'Common Causes of Knee Pain',
        content: [
          'Arthritis: Osteoarthritis, rheumatoid arthritis, and post-traumatic arthritis cause gradual onset of pain, stiffness, and swelling.',
          'Ligament injuries: ACL, PCL, MCL, and LCL tears typically result from sports injuries or trauma, causing instability and pain.',
          'Meniscus tears: Cartilage tears cause pain along the joint line, often with clicking, catching, or locking.',
          'Patellofemoral pain syndrome: Pain around or behind the kneecap, common in runners and young adults.',
          'Tendonitis: Inflammation of the patellar tendon or quadriceps tendon causes pain with activity.',
          'Bursitis: Inflammation of the bursae around the knee causes localized swelling and pain.',
        ],
      },
    ],
    faqs: [
      { q: 'When should I see a doctor for knee pain?', a: 'See a doctor if knee pain persists for more than a few days, is severe, prevents weight-bearing, or is accompanied by significant swelling, deformity, or inability to straighten the knee.' },
      { q: 'What is the best treatment for knee pain?', a: 'Treatment depends on the cause. Rest, ice, compression, and elevation help acute injuries. Physical therapy, medications, injections, and surgery are options for chronic conditions.' },
      { q: 'Can knee pain go away on its own?', a: 'Mild knee pain from overuse often resolves with rest. However, pain from structural problems like ligament tears or arthritis typically requires targeted treatment.' },
    ],
    possibleCauses: ['Osteoarthritis', 'Ligament tear (ACL, MCL)', 'Meniscus tear', 'Patellofemoral pain syndrome', 'Tendonitis', 'Bursitis', 'Gout', 'Fracture'],
    whenToSeeDoctor: ['Persistent pain lasting more than a few days', 'Severe pain preventing weight-bearing', 'Significant knee swelling', 'Inability to fully straighten or bend the knee', 'Knee giving way or buckling', 'Pain after an injury'],
    relatedServices: ['knee-replacement', 'sports-injury-treatment', 'arthroscopy', 'arthritis-treatment'],
    relatedConditions: ['osteoarthritis', 'acl-tear', 'meniscus-tear'],
    ctaText: 'Knee pain does not have to limit your life. Get a thorough evaluation to understand the cause and find the right treatment.',
  },
  'hip-pain': {
    slug: 'hip-pain',
    title: 'Hip Pain',
    metaTitle: 'Hip Pain Treatment Nepal | Dr. Kshiteez Puri',
    metaDescription: 'Expert hip pain treatment in Nepal by Dr. Kshiteez Puri. Causes, diagnosis, and treatment for hip arthritis, bursitis, and tendonitis in Chitwan and Kathmandu.',
    h1: 'Hip Pain — Causes, Diagnosis & Treatment',
    summary: 'Hip pain is a common complaint that can significantly affect mobility and quality of life. It may originate from the hip joint itself or from surrounding structures.',
    introParagraphs: [
      'Hip pain can be challenging to diagnose because it may arise from the hip joint, surrounding muscles and tendons, or even from referred sources like the lower back or sacroiliac joint.',
      'The location of pain provides important diagnostic clues. Groin pain typically indicates intra-articular hip pathology, while lateral hip pain suggests trochanteric bursitis or gluteal tendon issues.',
      'Accurate diagnosis is essential for appropriate treatment. Dr. Kshiteez Puri offers comprehensive evaluation and management of hip pain.',
    ],
    sections: [
      {
        heading: 'Common Causes of Hip Pain',
        content: [
          'Osteoarthritis: The most common cause of chronic hip pain in older adults, causing groin pain, stiffness, and difficulty with walking and stairs.',
          'Trochanteric bursitis: Inflammation of the bursa on the outside of the hip causes lateral hip pain that worsens with lying on the affected side.',
          'Hip labral tear: A tear in the cartilage rim of the hip socket causing deep groin pain and clicking sensations.',
          'Avascular necrosis: Death of bone tissue due to reduced blood supply, causing progressive hip pain and collapse of the femoral head.',
        ],
      },
    ],
    faqs: [
      { q: 'When should I worry about hip pain?', a: 'Seek evaluation if hip pain is severe, persistent, limits your daily activities, or is accompanied by fever, inability to bear weight, or sudden onset after a fall.' },
      { q: 'How is hip arthritis diagnosed?', a: 'Diagnosis is made through clinical examination and X-rays, which show joint space narrowing, osteophytes, and other arthritic changes.' },
    ],
    possibleCauses: ['Osteoarthritis', 'Trochanteric bursitis', 'Hip labral tear', 'Avascular necrosis', 'Hip fracture', 'Sciatica', 'Iliopsoas tendonitis'],
    whenToSeeDoctor: ['Persistent hip pain', 'Pain with walking or weight-bearing', 'Groin pain or clicking', 'Stiffness limiting daily activities', 'Pain that wakes you at night'],
    relatedServices: ['hip-replacement', 'arthritis-treatment'],
    relatedConditions: ['osteoarthritis'],
    ctaText: 'Hip pain that limits your mobility deserves attention. Get a thorough evaluation to find the cause and explore treatment options.',
  },
  'shoulder-pain': {
    slug: 'shoulder-pain',
    title: 'Shoulder Pain',
    metaTitle: 'Shoulder Pain Treatment Nepal | Dr. Kshiteez Puri',
    metaDescription: 'Expert shoulder pain treatment in Nepal by Dr. Kshiteez Puri. Rotator cuff injuries, frozen shoulder, impingement, and shoulder arthritis diagnosis and treatment.',
    h1: 'Shoulder Pain — Causes, Diagnosis & Treatment',
    summary: 'Shoulder pain can arise from various structures including the rotator cuff, labrum, bursa, or the joint itself. Proper diagnosis is key to effective treatment.',
    introParagraphs: [
      'The shoulder is the most mobile joint in the body, making it susceptible to a wide range of injuries and conditions. Pain can originate from the joints, muscles, tendons, ligaments, or referred from the neck.',
      'The nature, location, and timing of pain help identify the underlying cause. Night pain and pain with overhead activities are common patterns.',
      'Dr. Kshiteez Puri provides comprehensive evaluation and treatment for all causes of shoulder pain.',
    ],
    sections: [
      {
        heading: 'Common Causes of Shoulder Pain',
        content: [
          'Rotator cuff injuries: Tendonitis, impingement, or tears of the rotator cuff tendons cause pain with overhead activities and night pain.',
          'Frozen shoulder (adhesive capsulitis): Progressive stiffness and pain, typically developing over months and resolving over 1-3 years.',
          'Shoulder impingement: Pinching of the rotator cuff tendons between the humeral head and the acromion during arm elevation.',
          'Shoulder arthritis: Glenohumeral or acromioclavicular joint arthritis causing pain and stiffness.',
          'Shoulder instability: Dislocation or subluxation causing pain and a feeling of the shoulder slipping out of place.',
        ],
      },
    ],
    faqs: [
      { q: 'When should I see a doctor for shoulder pain?', a: 'See a doctor if shoulder pain persists more than a week, limits your activities, or follows an injury. Sudden severe pain with inability to raise the arm requires prompt evaluation.' },
      { q: 'Can shoulder pain be related to neck problems?', a: 'Yes, cervical spine conditions like disc herniations or nerve compression can refer pain to the shoulder area.' },
    ],
    possibleCauses: ['Rotator cuff tear', 'Frozen shoulder', 'Shoulder impingement', 'Shoulder arthritis', 'Shoulder dislocation', 'Labral tear', 'Biceps tendonitis', 'Cervical radiculopathy'],
    whenToSeeDoctor: ['Persistent shoulder pain', 'Difficulty raising the arm', 'Night pain disturbing sleep', 'Pain after a fall or injury', 'Shoulder feeling unstable or slipping'],
    relatedServices: ['sports-injury-treatment', 'arthritis-treatment'],
    relatedConditions: ['frozen-shoulder'],
    ctaText: 'Shoulder pain can significantly impact your daily life. Get expert evaluation to identify the cause and start effective treatment.',
  },
  'joint-swelling': {
    slug: 'joint-swelling',
    title: 'Joint Swelling',
    metaTitle: 'Joint Swelling Treatment Nepal | Dr. Kshiteez Puri',
    metaDescription: 'Expert evaluation of joint swelling in Nepal by Dr. Kshiteez Puri. Causes include arthritis, injury, infection, and gout. Diagnosis and treatment in Chitwan and Kathmandu.',
    h1: 'Joint Swelling — Causes & Treatment',
    summary: 'Joint swelling (effusion) occurs when excess fluid accumulates in or around a joint. It can be a sign of injury, inflammation, infection, or systemic disease.',
    introParagraphs: [
      'Joint swelling is a common symptom that can affect any joint in the body. It may be accompanied by pain, warmth, redness, and stiffness.',
      'The cause of joint swelling ranges from acute injuries to chronic inflammatory conditions. Accurate diagnosis is essential for appropriate treatment.',
      'Dr. Kshiteez Puri provides thorough evaluation of joint swelling to identify the underlying cause and recommend effective treatment.',
    ],
    sections: [
      {
        heading: 'Common Causes of Joint Swelling',
        content: [
          'Acute injury: Ligament sprains, fractures, and meniscus tears cause rapid swelling due to bleeding or fluid accumulation within the joint.',
          'Arthritis: Osteoarthritis causes gradual swelling, while inflammatory arthritis (rheumatoid, gout) causes acute, painful swelling.',
          'Infection: Septic arthritis is a medical emergency requiring urgent treatment to prevent joint destruction.',
          'Bursitis: Inflammation of the fluid-filled sacs (bursae) near joints causes localized swelling and tenderness.',
        ],
      },
    ],
    faqs: [
      { q: 'When is joint swelling an emergency?', a: 'Sudden, severe joint swelling with fever, redness, and inability to move the joint requires immediate medical attention as it may indicate infection.' },
      { q: 'How is joint swelling treated?', a: 'Treatment depends on the cause. Rest, ice, compression, and elevation help acute swelling. Anti-inflammatory medications, joint aspiration, and treating the underlying condition are also used.' },
    ],
    possibleCauses: ['Acute injury', 'Osteoarthritis', 'Rheumatoid arthritis', 'Gout', 'Septic arthritis', 'Bursitis', 'Ligament tear'],
    whenToSeeDoctor: ['Sudden, severe swelling', 'Swelling with fever or redness', 'Inability to bear weight or move the joint', 'Persistent swelling', 'Swelling after an injury'],
    relatedServices: ['arthritis-treatment', 'knee-replacement', 'sports-injury-treatment'],
    relatedConditions: ['osteoarthritis', 'rheumatoid-arthritis', 'acl-tear', 'meniscus-tear'],
    ctaText: 'Joint swelling should not be ignored. Get a thorough evaluation to determine the cause and appropriate treatment.',
  },
  'back-pain': {
    slug: 'back-pain',
    title: 'Back Pain',
    metaTitle: 'Back Pain Treatment Nepal | Dr. Kshiteez Puri',
    metaDescription: 'Expert back pain treatment in Nepal by Dr. Kshiteez Puri. Causes, diagnosis, and treatment for lower back pain, sciatica, and spine conditions in Chitwan and Kathmandu.',
    h1: 'Back Pain — Causes, Diagnosis & Treatment',
    summary: 'Back pain is one of the most common reasons for medical visits. It can range from a dull ache to sharp, debilitating pain and may be acute or chronic.',
    introParagraphs: [
      'Back pain affects approximately 80% of people at some point in their lives. Most episodes are mechanical in nature and improve with conservative treatment within 4-6 weeks.',
      'However, persistent or severe back pain requires thorough evaluation to identify specific causes. Red flags such as neurological symptoms, unexplained weight loss, or fever require urgent assessment.',
      'Dr. Kshiteez Puri provides comprehensive back care with emphasis on accurate diagnosis and evidence-based treatment.',
    ],
    sections: [
      {
        heading: 'Common Causes of Back Pain',
        content: [
          'Mechanical back pain: Muscle and ligament strains from heavy lifting, poor posture, or sudden movements. This is the most common type.',
          'Disc herniation: Bulging or ruptured discs can compress nerve roots, causing pain, numbness, or weakness radiating to the legs (sciatica).',
          'Spinal stenosis: Narrowing of the spinal canal causing nerve compression, typically in older adults.',
          'Degenerative disc disease: Age-related changes causing chronic low-grade back pain with periodic flare-ups.',
          'Spondylolisthesis: Forward slippage of one vertebra over another causing instability and nerve compression.',
        ],
      },
    ],
    faqs: [
      { q: 'When should I see a doctor for back pain?', a: 'Seek medical attention if pain persists beyond 2-3 weeks, is severe, radiates down the leg, or is accompanied by numbness, weakness, fever, or bowel/bladder changes.' },
      { q: 'Do I need an X-ray or MRI for back pain?', a: 'Not immediately. Most acute back pain does not require imaging. X-ray or MRI may be recommended if pain persists beyond 4-6 weeks or if red flags are present.' },
    ],
    possibleCauses: ['Muscle strain', 'Disc herniation', 'Spinal stenosis', 'Degenerative disc disease', 'Spondylolisthesis', 'Sciatica', 'Osteoarthritis'],
    whenToSeeDoctor: ['Pain persisting beyond 2-3 weeks', 'Pain radiating down the leg', 'Numbness or weakness in the legs', 'History of cancer or osteoporosis', 'Fever with back pain', 'Bowel or bladder changes'],
    relatedServices: ['back-pain-treatment', 'arthritis-treatment'],
    relatedConditions: ['osteoarthritis'],
    ctaText: 'Back pain does not have to control your life. Get proper evaluation and treatment to find relief.',
  },
  'neck-pain': {
    slug: 'neck-pain',
    title: 'Neck Pain',
    metaTitle: 'Neck Pain Treatment Nepal | Dr. Kshiteez Puri',
    metaDescription: 'Expert neck pain treatment in Nepal by Dr. Kshiteez Puri. Causes include muscle strain, disc herniation, and cervical spondylosis in Chitwan and Kathmandu.',
    h1: 'Neck Pain — Causes, Diagnosis & Treatment',
    summary: 'Neck pain is a common condition that can range from mild discomfort to severe, debilitating pain. It often improves with conservative treatment.',
    introParagraphs: [
      'Neck pain can result from muscle tension, poor posture, trauma, or degenerative conditions affecting the cervical spine. It may be accompanied by headaches, shoulder pain, or arm symptoms.',
      'Most neck pain episodes resolve within weeks with conservative care. However, persistent or severe symptoms require evaluation.',
      'Dr. Kshiteez Puri provides comprehensive evaluation and treatment for neck pain and related conditions.',
    ],
    sections: [
      {
        heading: 'Common Causes of Neck Pain',
        content: [
          'Muscle strain: Poor posture, prolonged screen time, sleeping in awkward positions.',
          'Cervical spondylosis: Age-related wear and tear of the cervical spine causing disc degeneration and osteophyte formation.',
          'Cervical disc herniation: Disc material pressing on nerve roots causing arm pain, numbness, or weakness.',
          'Whiplash: Neck injury from sudden acceleration-deceleration, commonly from motor vehicle accidents.',
        ],
      },
    ],
    faqs: [
      { q: 'How is neck pain treated?', a: 'Most neck pain improves with posture correction, ergonomic adjustments, gentle stretching, heat/ice therapy, and over-the-counter pain medications.' },
      { q: 'When should I worry about neck pain?', a: 'Seek immediate care if neck pain follows a fall or injury, is accompanied by fever, headache, or neurological symptoms like arm weakness or numbness.' },
    ],
    possibleCauses: ['Muscle strain', 'Cervical spondylosis', 'Disc herniation', 'Whiplash', 'Poor posture', 'Cervical radiculopathy'],
    whenToSeeDoctor: ['Persistent pain beyond 2 weeks', 'Pain radiating down the arm', 'Numbness or weakness in hands', 'Headaches with neck pain', 'Pain after an injury'],
    relatedServices: ['back-pain-treatment', 'arthritis-treatment'],
    relatedConditions: [],
    ctaText: 'Neck pain that persists deserves proper evaluation. Get clear answers and an effective treatment plan.',
  },
};
