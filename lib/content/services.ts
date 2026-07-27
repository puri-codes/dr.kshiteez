export interface ContentPage {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  summary: string;
  introParagraphs: string[];
  sections: {
    heading: string;
    content: string[];
  }[];
  faqs: { q: string; a: string }[];
  relatedServices: string[];
  relatedConditions: string[];
  symptoms: string[];
  treatments: string[];
  recovery: string;
  risks: string[];
  benefits: string[];
  alternatives: string[];
  ctaText: string;
}

export const services: Record<string, ContentPage> = {
  'knee-replacement': {
    slug: 'knee-replacement',
    title: 'Knee Replacement Surgery',
    metaTitle: 'Knee Replacement Surgery Nepal | Dr. Kshiteez Puri',
    metaDescription: 'Total and partial knee replacement surgery in Nepal by Dr. Kshiteez Puri. Advanced knee replacement for arthritis, deformity, and chronic knee pain. Consultation in Chitwan and Kathmandu.',
    h1: 'Knee Replacement Surgery in Nepal',
    summary: 'Knee replacement surgery is a highly effective procedure for patients with advanced knee arthritis, deformity, or chronic knee pain that has not responded to conservative treatments. Dr. Kshiteez Puri provides comprehensive knee replacement services including total knee replacement (TKR) and partial knee replacement.',
    introParagraphs: [
      'Knee replacement surgery, also known as knee arthroplasty, is one of the most successful orthopedic procedures performed today. It involves replacing damaged articular surfaces of the knee joint with prosthetic components to relieve pain, restore function, and improve quality of life.',
      'In Nepal, knee replacement has become increasingly accessible with excellent outcomes. Dr. Kshiteez Puri performs knee replacement surgery with careful patient selection, meticulous surgical technique, and comprehensive rehabilitation planning.',
      'The decision to proceed with knee replacement is made collaboratively after a thorough evaluation of your symptoms, physical examination findings, imaging studies, and a discussion of your goals and expectations.',
    ],
    sections: [
      {
        heading: 'What Is Knee Replacement Surgery?',
        content: [
          'Knee replacement surgery involves removing damaged cartilage and bone from the knee joint and replacing them with artificial components made of metal alloys, high-grade plastics, and ceramic materials. These prosthetic components recreate the smooth gliding surface of a healthy knee joint.',
          'The procedure can be performed as a total knee replacement (replacing all three compartments of the knee) or a partial knee replacement (replacing only the damaged compartment). The choice depends on the extent and location of arthritis.',
          'Modern knee replacement techniques emphasize soft tissue balance, proper alignment, and restoration of normal knee kinematics. Patient-specific instrumentation and computer-assisted navigation may be used to enhance precision.',
        ],
      },
      {
        heading: 'Who Needs Knee Replacement?',
        content: [
          'Knee replacement is typically recommended for patients with advanced arthritis who have not achieved adequate relief from conservative treatments such as medications, physical therapy, injections, and activity modification.',
          'Common indications include severe osteoarthritis, rheumatoid arthritis, post-traumatic arthritis, avascular necrosis, and knee deformities that significantly impair daily activities like walking, climbing stairs, and getting in and out of chairs.',
          'Ideal candidates have realistic expectations, are motivated to participate in rehabilitation, and have medical conditions optimized for surgery.',
        ],
      },
      {
        heading: 'The Knee Replacement Procedure',
        content: [
          'The surgery is performed under regional or general anesthesia and typically takes 1-2 hours. An incision is made over the front of the knee, and the damaged bone ends are precisely prepared to accept the prosthetic components.',
          'The femoral component (metal) is placed on the end of the thigh bone, the tibial component (metal with a plastic insert) on the top of the shin bone, and the patellar component (plastic) on the back of the kneecap. The components are fixed with bone cement or press-fit techniques.',
          'After implant placement, the knee is taken through a full range of motion to ensure stability and proper tracking. The incision is closed, and a sterile dressing is applied.',
        ],
      },
      {
        heading: 'Recovery After Knee Replacement',
        content: [
          'Hospital stay is typically 2-4 days. Physical therapy begins on the first day after surgery, focusing on gentle range of motion exercises, strengthening, and walking with assistance.',
          'At home, patients continue with prescribed exercises, ice therapy, and pain management. Most patients walk with a walker or crutches for 2-4 weeks, then transition to a cane. Driving resumes at 4-6 weeks for the left knee and 6-8 weeks for the right knee.',
          'Full recovery takes 3-6 months, with continued improvement for up to one year. Most patients experience significant pain relief and functional improvement within 6-12 weeks after surgery.',
        ],
      },
    ],
    faqs: [
      { q: 'How long does a knee replacement last?', a: 'Modern knee replacements typically last 15-25 years. The longevity depends on activity level, weight, and surgical technique. Regular follow-up is recommended to monitor implant condition.' },
      { q: 'Is knee replacement painful?', a: 'Pain is managed effectively with a combination of regional anesthesia, nerve blocks, oral medications, and ice therapy. Most patients report that post-operative pain is less severe than their pre-operative arthritis pain.' },
      { q: 'When can I walk after knee replacement?', a: 'Most patients stand and walk with assistance on the first day after surgery. By 2-4 weeks, walking with a cane is typical. Unassisted walking is usually achieved by 6-8 weeks.' },
      { q: 'What is the cost of knee replacement in Nepal?', a: 'Knee replacement in Nepal is significantly more affordable than in Western countries while maintaining high quality standards. Contact the clinic for specific pricing.' },
      { q: 'Can I bend my knee after replacement?', a: 'Yes, regaining knee bending is a key goal of rehabilitation. Most patients achieve 110-130 degrees of flexion, sufficient for all daily activities including sitting, climbing stairs, and squatting to a limited degree.' },
    ],
    relatedServices: ['hip-replacement', 'arthroscopy', 'arthritis-treatment'],
    relatedConditions: ['osteoarthritis', 'rheumatoid-arthritis'],
    symptoms: ['knee-pain', 'joint-swelling', 'stiff-knee', 'clicking-knee'],
    treatments: ['Physical therapy', 'Pain management', 'Assistive device training', 'Home exercise program', 'Activity modification guidance'],
    recovery: 'Recovery from knee replacement follows a structured pathway: hospital stay (2-4 days), early mobilization, home rehabilitation (weeks 1-6), outpatient physical therapy (weeks 6-12), and gradual return to full activities (3-12 months).',
    risks: ['Infection', 'Blood clots (DVT)', 'Implant loosening', 'Nerve or blood vessel injury', 'Stiffness', 'Persistent pain', 'Fracture around the implant'],
    benefits: ['Significant pain relief', 'Improved mobility and function', 'Enhanced quality of life', 'Correction of deformity', 'Long-term durability'],
    alternatives: ['Medications', 'Physical therapy', 'Corticosteroid injections', 'Viscosupplementation', 'Activity modification', 'Weight loss'],
    ctaText: 'If knee pain is affecting your daily life, a consultation can help determine whether knee replacement is the right option for you.',
  },
  'hip-replacement': {
    slug: 'hip-replacement',
    title: 'Hip Replacement Surgery',
    metaTitle: 'Hip Replacement Surgery Nepal | Dr. Kshiteez Puri',
    metaDescription: 'Total hip replacement surgery in Nepal by Dr. Kshiteez Puri. Advanced hip replacement for arthritis, avascular necrosis, and hip fractures. Consult in Chitwan and Kathmandu.',
    h1: 'Hip Replacement Surgery in Nepal',
    summary: 'Hip replacement surgery is a highly successful procedure for relieving hip pain and restoring function in patients with advanced hip arthritis, avascular necrosis, or certain hip fractures.',
    introParagraphs: [
      'Hip replacement surgery, or hip arthroplasty, involves removing damaged articular cartilage and bone from the hip joint and replacing them with artificial components. It is one of the most effective orthopedic procedures for relieving pain and restoring mobility.',
      'The procedure has evolved significantly with advances in materials science, surgical techniques, and implant design. Modern hip replacements offer excellent longevity and function.',
      'Dr. Kshiteez Puri provides comprehensive hip replacement services using evidence-based approaches tailored to each patient\'s anatomy and lifestyle needs.',
    ],
    sections: [
      {
        heading: 'What Is Hip Replacement Surgery?',
        content: [
          'Total hip replacement involves replacing the femoral head (ball) and the acetabulum (socket) with prosthetic components. The artificial ball is typically made of ceramic or metal, and the socket is lined with a durable plastic or ceramic liner.',
          'Several surgical approaches are available, including posterior, anterior, and lateral approaches. The choice depends on patient anatomy, surgeon preference, and specific clinical considerations.',
          'Minimally invasive techniques may be utilized to reduce muscle damage, decrease pain, and accelerate recovery in appropriately selected patients.',
        ],
      },
      {
        heading: 'Who Needs Hip Replacement?',
        content: [
          'Hip replacement is recommended for patients with advanced hip arthritis causing significant pain, stiffness, and functional limitation that has not responded to conservative treatment.',
          'Common conditions include osteoarthritis, rheumatoid arthritis, avascular necrosis (osteonecrosis) of the femoral head, hip fractures, and certain childhood hip conditions that lead to adult arthritis.',
          'Symptoms that suggest the need for hip replacement include pain that limits daily activities, nighttime pain, stiffness making it difficult to put on shoes or socks, and limited improvement with medications or therapy.',
        ],
      },
    ],
    faqs: [
      { q: 'How long does hip replacement last?', a: 'Modern hip replacements typically last 20-25 years or longer with proper care and activity modification.' },
      { q: 'When can I walk after hip replacement?', a: 'Most patients walk with a walker on the same day or first day after surgery. By 4-6 weeks, most walk with a cane, and by 3 months, unassisted walking is typical.' },
      { q: 'What are the precautions after hip replacement?', a: 'Posterior hip precautions (avoiding bending past 90 degrees, crossing legs, or turning the foot inward) may be recommended for 6-12 weeks depending on the surgical approach.' },
      { q: 'Can I return to sports after hip replacement?', a: 'Low-impact activities like walking, swimming, cycling, and golf are encouraged. High-impact activities like running and contact sports are generally discouraged to protect implant longevity.' },
    ],
    relatedServices: ['knee-replacement', 'arthritis-treatment'],
    relatedConditions: ['osteoarthritis', 'rheumatoid-arthritis'],
    symptoms: ['hip-pain', 'joint-swelling', 'limping'],
    treatments: ['Physical therapy', 'Pain management', 'Gait training', 'Home exercise program', 'Activity modification'],
    recovery: 'Hospital stay 1-3 days. Walking with assistance begins immediately. Home therapy continues for 4-6 weeks. Return to driving at 4-6 weeks. Full recovery typically takes 3-6 months.',
    risks: ['Infection', 'Blood clots', 'Dislocation', 'Implant loosening', 'Nerve injury', 'Leg length discrepancy', 'Fracture'],
    benefits: ['Dramatic pain relief', 'Restored mobility', 'Improved quality of life', 'Long-term durability', 'Correction of deformity'],
    alternatives: ['Medications', 'Physical therapy', 'Injections', 'Activity modification', 'Weight management'],
    ctaText: 'If hip pain is limiting your daily activities, schedule a consultation to discuss whether hip replacement is right for you.',
  },
  'sports-injury-treatment': {
    slug: 'sports-injury-treatment',
    title: 'Sports Injury Treatment',
    metaTitle: 'Sports Injury Treatment Nepal | Dr. Kshiteez Puri',
    metaDescription: 'Expert sports injury treatment in Nepal by Dr. Kshiteez Puri. ACL reconstruction, meniscus repair, shoulder stabilization, and sports rehabilitation in Chitwan and Kathmandu.',
    h1: 'Sports Injury Treatment in Nepal',
    summary: 'Sports injuries require specialized care to ensure optimal healing and safe return to activity. Dr. Kshiteez Puri provides comprehensive management of sports-related injuries from initial evaluation through rehabilitation.',
    introParagraphs: [
      'Sports injuries can range from minor sprains to complex ligament tears requiring surgical reconstruction. Proper diagnosis and timely treatment are essential for optimal outcomes and prevention of long-term joint problems.',
      'Whether you are a competitive athlete or a weekend warrior, returning to your sport safely requires a structured approach to treatment and rehabilitation.',
      'Dr. Kshiteez Puri offers comprehensive sports injury care including non-surgical management, arthroscopic surgery, and guided rehabilitation protocols.',
    ],
    sections: [
      {
        heading: 'Common Sports Injuries Treated',
        content: [
          'ACL tears: The anterior cruciate ligament is commonly injured during pivoting sports. Treatment options include reconstruction using autograft or allograft tissue.',
          'Meniscus tears: The cartilage cushions in the knee can tear during twisting movements. Treatment ranges from conservative management to arthroscopic repair or partial meniscectomy.',
          'Shoulder injuries: Including dislocations, rotator cuff tears, labral tears, and impingement syndrome. Treatment depends on the specific pathology and patient goals.',
          'Ligament sprains, muscle strains, tendonitis, and stress fractures are also commonly managed with a combination of rest, physical therapy, and graded return to activity.',
        ],
      },
    ],
    faqs: [
      { q: 'When can I return to sports after ACL reconstruction?', a: 'Return to sport typically takes 6-12 months after ACL reconstruction, depending on the sport, rehabilitation progress, and clearance from your surgeon.' },
      { q: 'Do all sports injuries require surgery?', a: 'No. Many sports injuries can be managed successfully with rest, physical therapy, and activity modification. Surgery is reserved for specific injuries that do not heal adequately with conservative care.' },
      { q: 'What is the recovery time for a meniscus repair?', a: 'Recovery depends on the type of tear and treatment. Partial meniscectomy recovery is 4-6 weeks, while meniscus repair requires 3-6 months of protected weight-bearing and rehabilitation.' },
    ],
    relatedServices: ['arthroscopy', 'knee-replacement'],
    relatedConditions: ['acl-tear', 'meniscus-tear', 'frozen-shoulder'],
    symptoms: ['knee-pain', 'shoulder-pain', 'joint-swelling'],
    treatments: ['Physical therapy', 'Activity modification', 'Bracing', 'Surgical reconstruction when indicated', 'Graduated return-to-sport protocol'],
    recovery: 'Recovery varies by injury type and severity. Non-surgical injuries typically heal in 2-6 weeks. Surgical injuries require 3-12 months for complete recovery and return to sport.',
    risks: ['Re-injury', 'Incomplete healing', 'Stiffness', 'Muscle weakness', 'Delayed return to sport'],
    benefits: ['Safe return to activity', 'Reduced risk of re-injury', 'Optimized healing', 'Improved strength and conditioning', 'Long-term joint health'],
    alternatives: ['Rest and activity modification', 'Physical therapy', 'Bracing', 'Anti-inflammatory medications'],
    ctaText: 'A sports injury that does not heal properly can lead to chronic problems. Get it evaluated promptly.',
  },
  'fracture-management': {
    slug: 'fracture-management',
    title: 'Fracture Management',
    metaTitle: 'Fracture Management Nepal | Dr. Kshiteez Puri',
    metaDescription: 'Expert fracture management in Nepal by Dr. Kshiteez Puri. Casting, splinting, internal and external fixation for all types of fractures. Emergency care in Chitwan and Kathmandu.',
    h1: 'Fracture Management in Nepal',
    summary: 'Comprehensive fracture care from initial assessment through healing. Dr. Kshiteez Puri manages all types of fractures using evidence-based approaches tailored to each patient.',
    introParagraphs: [
      'Fractures are among the most common orthopedic emergencies. Proper management is crucial for ensuring optimal healing, preventing complications, and restoring function.',
      'The approach to fracture treatment depends on multiple factors including the location and pattern of the fracture, the patient\'s age and activity level, and associated injuries.',
      'Dr. Kshiteez Puri provides comprehensive fracture care ranging from simple cast application to complex surgical fixation, with close follow-up throughout the healing process.',
    ],
    sections: [
      {
        heading: 'Types of Fractures Treated',
        content: [
          'Simple fractures: Clean breaks with minimal soft tissue damage, typically managed with casting or splinting.',
          'Compound (open) fractures: The bone pierces the skin, requiring urgent surgical cleaning and fixation.',
          'Comminuted fractures: The bone breaks into multiple fragments, often requiring surgical fixation.',
          'Stress fractures: Hairline cracks from repetitive loading, usually managed with activity modification.',
        ],
      },
      {
        heading: 'Treatment Approaches',
        content: [
          'Non-surgical management: Casting, splinting, bracing, and functional treatment for stable fractures with acceptable alignment.',
          'Surgical fixation: Internal fixation using plates, screws, and intramedullary nails for unstable fractures or those requiring anatomic reduction.',
          'External fixation: Temporary or definitive stabilization using pins and external frames for severe open fractures or polytrauma.',
        ],
      },
    ],
    faqs: [
      { q: 'How long does a fracture take to heal?', a: 'Most fractures heal in 6-12 weeks. Factors affecting healing include the location, severity, age, nutrition, and smoking status.' },
      { q: 'Will I need surgery for my fracture?', a: 'Not all fractures require surgery. Simple, stable fractures with good alignment can be treated with casting. Surgery is needed for unstable, displaced, or open fractures.' },
      { q: 'What is the recovery process after fracture surgery?', a: 'Recovery involves initial immobilization, gradual mobilization, physical therapy, and progression to full weight-bearing as healing progresses on X-ray.' },
    ],
    relatedServices: ['trauma-care', 'sports-injury-treatment'],
    relatedConditions: ['osteoarthritis'],
    symptoms: ['bone-pain', 'joint-swelling'],
    treatments: ['Casting and splinting', 'Surgical fixation', 'Physical therapy', 'Pain management', 'Bone healing monitoring'],
    recovery: 'Initial immobilization 4-8 weeks. Physical therapy begins after cast removal or when stable. Return to full activity typically 3-6 months.',
    risks: ['Non-union (failure to heal)', 'Malunion (healing in poor position)', 'Infection (especially open fractures)', 'Nerve or blood vessel injury', 'Compartment syndrome'],
    benefits: ['Restored bone alignment', 'Return to normal function', 'Pain relief', 'Prevention of long-term deformity'],
    alternatives: ['Splinting', 'Bracing', 'Functional casting', 'Activity modification'],
    ctaText: 'If you have suffered a fracture, prompt evaluation is essential for optimal healing.',
  },
  'arthritis-treatment': {
    slug: 'arthritis-treatment',
    title: 'Arthritis Treatment',
    metaTitle: 'Arthritis Treatment Nepal | Dr. Kshiteez Puri',
    metaDescription: 'Comprehensive arthritis treatment in Nepal by Dr. Kshiteez Puri. Management of osteoarthritis, rheumatoid arthritis, and inflammatory joint conditions. Non-surgical and surgical options.',
    h1: 'Arthritis Treatment in Nepal',
    summary: 'Arthritis is a common condition causing joint pain, stiffness, and reduced function. Dr. Kshiteez Puri provides comprehensive arthritis management from conservative care to surgical intervention.',
    introParagraphs: [
      'Arthritis affects millions of people worldwide and is a leading cause of disability. It involves inflammation of one or more joints, causing pain, swelling, stiffness, and decreased range of motion.',
      'The most common types are osteoarthritis (wear-and-tear arthritis) and rheumatoid arthritis (autoimmune inflammatory arthritis). Each requires a different treatment approach.',
      'Treatment aims to relieve pain, maintain or improve joint function, and prevent disease progression. Dr. Kshiteez Puri offers a full spectrum of arthritis treatments.',
    ],
    sections: [
      {
        heading: 'Types of Arthritis Treated',
        content: [
          'Osteoarthritis: The most common form, caused by progressive wear of articular cartilage. Commonly affects knees, hips, hands, and spine.',
          'Rheumatoid Arthritis: An autoimmune condition causing synovial inflammation, joint erosion, and deformity. Requires multidisciplinary management.',
          'Post-traumatic Arthritis: Develops after joint injuries, fractures, or ligament damage. Prevention through proper initial treatment is key.',
          'Gout and pseudogout: Crystal-induced arthropathies causing acute inflammatory flares and chronic joint damage if untreated.',
        ],
      },
      {
        heading: 'Treatment Options',
        content: [
          'Non-surgical: Lifestyle modification, physical therapy, medications (NSAIDs, analgesics), corticosteroid injections, viscosupplementation, and weight management.',
          'Surgical: Arthroscopic debridement, osteotomy, joint fusion, and joint replacement for advanced cases not responding to conservative care.',
        ],
      },
    ],
    faqs: [
      { q: 'Can arthritis be cured?', a: 'While arthritis cannot be cured, it can be effectively managed with appropriate treatment. Many patients achieve excellent symptom control and maintain active lifestyles.' },
      { q: 'Is exercise good for arthritis?', a: 'Yes, appropriate exercise strengthens muscles around joints, improves flexibility, and helps maintain a healthy weight. Low-impact activities like swimming, cycling, and walking are particularly beneficial.' },
      { q: 'When is surgery needed for arthritis?', a: 'Surgery is considered when conservative treatments no longer provide adequate pain relief and joint function is significantly impaired, affecting quality of life.' },
    ],
    relatedServices: ['knee-replacement', 'hip-replacement'],
    relatedConditions: ['osteoarthritis', 'rheumatoid-arthritis'],
    symptoms: ['joint-pain', 'joint-swelling', 'stiff-knee'],
    treatments: ['Medications', 'Physical therapy', 'Joint injections', 'Lifestyle modification', 'Weight management', 'Assistive devices'],
    recovery: 'Arthritis management is ongoing. Most patients see improvement within 4-8 weeks of starting a treatment plan. Surgical recovery depends on the procedure performed.',
    risks: ['Medication side effects', 'Infection from injections', 'Surgical risks for joint replacement'],
    benefits: ['Pain relief', 'Improved joint function', 'Better quality of life', 'Slowed disease progression', 'Avoidance or delay of surgery'],
    alternatives: ['Natural supplements', 'Acupuncture', 'Dietary modifications', 'Heat and cold therapy'],
    ctaText: 'Living with arthritis does not mean living with constant pain. Explore your treatment options today.',
  },
  'back-pain-treatment': {
    slug: 'back-pain-treatment',
    title: 'Back Pain Treatment',
    metaTitle: 'Back Pain Treatment Nepal | Dr. Kshiteez Puri',
    metaDescription: 'Expert back pain treatment in Nepal by Dr. Kshiteez Puri. Evaluation and management of back pain, neck pain, sciatica, and spine conditions in Chitwan and Kathmandu.',
    h1: 'Back Pain Treatment in Nepal',
    summary: 'Back pain is one of the most common reasons people seek medical care. Dr. Kshiteez Puri provides comprehensive evaluation and treatment for back pain, neck pain, and related spine conditions.',
    introParagraphs: [
      'Back pain affects people of all ages and can significantly impact quality of life. Most episodes of back pain are mechanical in nature and improve with conservative care.',
      'However, persistent or severe back pain requires thorough evaluation to identify specific causes and guide appropriate treatment. Red flags such as neurological symptoms, weight loss, or fever require urgent assessment.',
      'Dr. Kshiteez Puri offers comprehensive spine care with emphasis on accurate diagnosis and conservative management whenever possible.',
    ],
    sections: [
      {
        heading: 'Common Causes of Back Pain',
        content: [
          'Muscle and ligament strains: The most common cause, often related to heavy lifting, sudden movements, or poor posture.',
          'Disc herniation: Bulging or ruptured intervertebral discs can compress nerve roots, causing pain, numbness, or weakness radiating to the legs (sciatica).',
          'Spinal stenosis: Narrowing of the spinal canal causing nerve compression, typically in older adults.',
          'Degenerative disc disease: Age-related changes in spinal discs causing chronic back pain.',
          'Spondylolisthesis: Forward slippage of one vertebra over another, causing instability and nerve compression.',
        ],
      },
    ],
    faqs: [
      { q: 'When should I see a doctor for back pain?', a: 'Seek medical attention if back pain persists beyond 2-3 weeks, is severe, radiates down your leg, or is accompanied by numbness, weakness, fever, or bowel/bladder changes.' },
      { q: 'Do I need surgery for my back pain?', a: 'Most back pain (over 90%) resolves with conservative treatment. Surgery is rarely needed and is reserved for specific conditions like progressive neurological deficits or cauda equina syndrome.' },
      { q: 'What treatments are available for back pain?', a: 'Treatment options include physical therapy, medications, activity modification, heat/cold therapy, spinal injections, and in select cases, surgical intervention.' },
    ],
    relatedServices: ['arthritis-treatment', 'sports-injury-treatment'],
    relatedConditions: ['sciatica'],
    symptoms: ['back-pain', 'neck-pain'],
    treatments: ['Physical therapy', 'Posture correction', 'Core strengthening', 'Pain management', 'Spinal injections', 'Activity modification'],
    recovery: 'Most acute back pain resolves within 4-6 weeks with conservative care. Chronic back pain may require ongoing management with periodic flare-ups.',
    risks: ['Rare progression to chronic pain', 'Neurological complications in untreated severe cases', 'Surgical risks for the small minority who require surgery'],
    benefits: ['Pain relief', 'Improved function', 'Return to normal activities', 'Prevention of chronic pain', 'Better understanding of spine health'],
    alternatives: ['Chiropractic care', 'Acupuncture', 'Yoga', 'Massage therapy', 'Mindfulness-based pain management'],
    ctaText: 'Back pain that limits your daily activities deserves proper evaluation. Schedule a consultation to get clear answers and a personalized treatment plan.',
  },
  'arthroscopy': {
    slug: 'arthroscopy',
    title: 'Arthroscopic Surgery',
    metaTitle: 'Arthroscopic Surgery Nepal | Dr. Kshiteez Puri',
    metaDescription: 'Minimally invasive arthroscopic surgery in Nepal by Dr. Kshiteez Puri. Knee and shoulder arthroscopy for meniscal tears, ACL reconstruction, and joint conditions.',
    h1: 'Arthroscopic Surgery in Nepal',
    summary: 'Arthroscopy is a minimally invasive surgical procedure that allows visualization and treatment of joint pathology through small incisions, resulting in faster recovery and less post-operative pain.',
    introParagraphs: [
      'Arthroscopy has revolutionized orthopedic surgery by enabling diagnosis and treatment of joint conditions without large incisions. A small camera (arthroscope) is inserted into the joint, allowing the surgeon to see and treat pathology on a monitor.',
      'The procedure is commonly performed on the knee, shoulder, hip, elbow, and ankle. Benefits include smaller incisions, less pain, faster recovery, and earlier return to activities.',
      'Dr. Kshiteez Puri performs arthroscopic surgery for a variety of knee and shoulder conditions using advanced techniques.',
    ],
    sections: [
      {
        heading: 'Common Arthroscopic Procedures',
        content: [
          'Knee arthroscopy: Meniscal repair or partial meniscectomy, ACL reconstruction, cartilage restoration, loose body removal, and synovial biopsy.',
          'Shoulder arthroscopy: Rotator cuff repair, labral repair, shoulder stabilization for dislocation, decompression for impingement, and biceps tenodesis.',
          'Diagnostic arthroscopy: Direct visualization of joint pathology when imaging studies are inconclusive.',
        ],
      },
    ],
    faqs: [
      { q: 'Is arthroscopy painful?', a: 'Arthroscopy is generally less painful than open surgery. Pain is managed with medications, ice therapy, and elevation. Most patients require only oral pain medications.' },
      { q: 'How long does it take to recover from arthroscopy?', a: 'Recovery depends on the procedure performed. Simple diagnostic arthroscopy recovery is 1-2 weeks. Ligament reconstruction requires 6-12 months for full recovery.' },
      { q: 'What are the risks of arthroscopy?', a: 'Risks are low but include infection, blood clots, stiffness, nerve injury, and the possibility that the procedure may not fully resolve symptoms.' },
    ],
    relatedServices: ['sports-injury-treatment', 'knee-replacement'],
    relatedConditions: ['acl-tear', 'meniscus-tear', 'frozen-shoulder'],
    symptoms: ['knee-pain', 'shoulder-pain', 'clicking-knee'],
    treatments: ['Post-operative rehabilitation', 'Pain management', 'Range of motion exercises', 'Strengthening program', 'Graduated return to activity'],
    recovery: 'Recovery varies by procedure. Diagnostic arthroscopy: 1-2 weeks. Meniscal repair: 4-6 weeks. ACL reconstruction: 6-12 months. Rotator cuff repair: 4-6 months.',
    risks: ['Infection', 'Blood clots', 'Stiffness', 'Nerve injury', 'Incomplete symptom relief', 'Need for re-operation'],
    benefits: ['Small incisions', 'Less post-operative pain', 'Faster recovery', 'Lower infection risk', 'Early mobilization'],
    alternatives: ['Open surgery', 'Non-surgical management', 'Physical therapy'],
    ctaText: 'If you have a joint problem that may benefit from arthroscopic evaluation, a consultation can help clarify the best approach.',
  },
  'trauma-care': {
    slug: 'trauma-care',
    title: 'Trauma & Emergency Orthopedic Care',
    metaTitle: 'Trauma & Emergency Orthopedic Care Nepal | Dr. Kshiteez Puri',
    metaDescription: 'Emergency orthopedic trauma care in Nepal by Dr. Kshiteez Puri. Acute management of fractures, dislocations, open fractures, and polytrauma in Chitwan and Kathmandu.',
    h1: 'Trauma & Emergency Orthopedic Care in Nepal',
    summary: 'Immediate, expert care for orthopedic emergencies including fractures, dislocations, open fractures, and polytrauma. Dr. Kshiteez Puri provides timely assessment and treatment of acute musculoskeletal injuries.',
    introParagraphs: [
      'Orthopedic trauma requires prompt assessment and treatment to prevent complications and optimize outcomes. From minor fractures to life-threatening polytrauma, a systematic approach is essential.',
      'The initial evaluation follows advanced trauma life support principles, prioritizing life-threatening injuries before addressing musculoskeletal injuries.',
      'Dr. Kshiteez Puri has extensive experience in managing orthopedic trauma, from emergency departments to definitive surgical care.',
    ],
    sections: [
      {
        heading: 'Types of Trauma Treated',
        content: [
          'Fractures: All types including simple, comminuted, open, and pathologic fractures.',
          'Dislocations: Joint dislocations of the shoulder, hip, knee, elbow, and digits requiring prompt reduction.',
          'Polytrauma: Patients with multiple injuries requiring coordinated care and staged surgical management.',
          'Open fractures: Bone exposed to the environment requiring urgent surgical cleaning, antibiotics, and stabilization.',
          'Periprosthetic fractures: Fractures around joint replacements requiring specialized management.',
        ],
      },
    ],
    faqs: [
      { q: 'When should I go to the emergency room for an injury?', a: 'Seek emergency care for severe pain, deformity, inability to move a limb, open wounds with visible bone, numbness or tingling, or any injury from high-energy trauma like a motor vehicle accident.' },
      { q: 'What is damage control orthopedics?', a: 'Damage control orthopedics is a staged approach to polytrauma where initial temporary stabilization is performed, followed by definitive fixation once the patient is medically stable.' },
    ],
    relatedServices: ['fracture-management', 'sports-injury-treatment'],
    relatedConditions: ['osteoarthritis'],
    symptoms: ['bone-pain', 'joint-swelling'],
    treatments: ['Emergency reduction and stabilization', 'Surgical fixation', 'Wound management', 'Antibiotic therapy', 'Rehabilitation planning'],
    recovery: 'Recovery depends on injury severity. Simple fractures heal in 6-12 weeks. Complex polytrauma may require months of staged treatment and rehabilitation.',
    risks: ['Infection', 'Non-union', 'Malunion', 'Compartment syndrome', 'Fatigue failure of implants', 'Post-traumatic arthritis'],
    benefits: ['Prompt pain relief', 'Restored alignment', 'Prevention of complications', 'Optimal functional recovery'],
    alternatives: ['Non-operative management for stable injuries'],
    ctaText: 'In case of an orthopedic emergency, seek immediate medical attention. Prompt treatment is critical for optimal outcomes.',
  },
};
