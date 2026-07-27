export interface RecoveryPage {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  summary: string;
  introParagraphs: string[];
  sections: { heading: string; content: string[] }[];
  timeline: { phase: string; duration: string; activities: string[] }[];
  faqs: { q: string; a: string }[];
  relatedServices: string[];
  tips: string[];
  ctaText: string;
}

export const recovery: Record<string, RecoveryPage> = {
  'knee-replacement-recovery': {
    slug: 'knee-replacement-recovery',
    title: 'Knee Replacement Recovery',
    metaTitle: 'Knee Replacement Recovery Guide | Dr. Kshiteez Puri Nepal',
    metaDescription: 'Complete knee replacement recovery guide by Dr. Kshiteez Puri. Hospital stay, home recovery, physical therapy timeline, and return to daily activities in Nepal.',
    h1: 'Knee Replacement Recovery — A Complete Guide',
    summary: 'Recovery from knee replacement surgery follows a structured pathway. Understanding what to expect at each stage helps you prepare and achieve the best possible outcome.',
    introParagraphs: [
      'Knee replacement recovery is a gradual process that requires patience, commitment to rehabilitation, and adherence to your surgeon\'s guidance. Most patients experience significant improvement within the first few months.',
      'The success of your knee replacement depends not only on the surgery itself but also on your active participation in rehabilitation. Following your recovery plan is essential for optimal outcomes.',
      'This guide provides a general overview of what to expect during knee replacement recovery. Your specific recovery may vary based on your individual circumstances and surgical approach.',
    ],
    sections: [
      {
        heading: 'Hospital Stay (Days 1-3)',
        content: [
          'Most patients stay in the hospital for 2-3 days after knee replacement surgery. Physical therapy begins on the first day after surgery.',
          'Day 1: You will sit up, stand with assistance, and may take a few steps with a walker. A physical therapist will guide you through gentle range of motion exercises.',
          'Day 2: Walking longer distances with a walker, climbing a few stairs, and continuing exercises. Pain is managed with medications and ice therapy.',
          'Day 3: Discharge planning begins. You should be able to get in and out of bed independently, walk with a walker, and perform your home exercise program.',
        ],
      },
      {
        heading: 'First 2 Weeks at Home',
        content: [
          'Continue prescribed exercises 2-3 times daily. Ice therapy helps reduce swelling and pain. Keep the surgical leg elevated when resting.',
          'You will need assistance with daily activities. Arrange for help with cooking, cleaning, and personal care during this period.',
          'Walking with a walker or crutches. Gradually increase walking distance as tolerated. Avoid prolonged sitting or standing.',
          'Keep the incision clean and dry. Showering is usually allowed after 48-72 hours with waterproof covering.',
        ],
      },
      {
        heading: 'Weeks 2-6: Early Recovery',
        content: [
          'Transition from walker to cane as your strength and balance improve. Most patients transition around weeks 2-4.',
          'Physical therapy continues 2-3 times weekly, focusing on range of motion, strengthening, and gait training.',
          'By week 6, most patients walk with a cane or independently for short distances. Knee bending should reach 90-110 degrees.',
          'Driving may resume at 4-6 weeks for left knee replacement (automatic transmission) or 6-8 weeks for right knee.',
        ],
      },
    ],
    timeline: [
      { phase: 'Hospital Stay', duration: '2-3 days', activities: ['Standing with assistance', 'Walking with walker', 'Gentle range of motion exercises', 'Pain management'] },
      { phase: 'Early Home Recovery', duration: 'Weeks 1-2', activities: ['Home exercise program', 'Walking with walker', 'Ice therapy', 'Assistance with daily activities'] },
      { phase: 'Intermediate Recovery', duration: 'Weeks 2-6', activities: ['Transition to cane', 'Outpatient physical therapy', 'Range of motion exercises', 'Strengthening program'] },
      { phase: 'Advanced Recovery', duration: 'Weeks 6-12', activities: ['Walking independently', 'Advanced strengthening', 'Return to driving', 'Gradual return to normal activities'] },
      { phase: 'Full Recovery', duration: 'Months 3-12', activities: ['Full range of motion', 'Return to low-impact sports', 'Continued strengthening', 'Annual follow-up'] },
    ],
    faqs: [
      { q: 'How long will I need pain medication after knee replacement?', a: 'Oral pain medications are typically needed for 2-6 weeks after surgery. Most patients transition to over-the-counter pain relievers by 4-6 weeks.' },
      { q: 'When can I return to work after knee replacement?', a: 'Desk work may resume at 4-6 weeks. Physically demanding jobs may require 3-6 months before return.' },
      { q: 'Will I need help at home after knee replacement?', a: 'Yes, arrange for assistance for at least the first 1-2 weeks after surgery. Having help with meals, personal care, and transportation is strongly recommended.' },
    ],
    relatedServices: ['knee-replacement'],
    tips: [
      'Prepare your home before surgery: remove trip hazards, arrange essential items within easy reach',
      'Stock up on groceries and supplies for at least two weeks',
      'Arrange for a friend or family member to assist during the first week',
      'Follow your exercise program consistently for best results',
      'Attend all follow-up appointments with your surgeon',
    ],
    ctaText: 'If you are considering knee replacement, understanding the recovery process helps you prepare for a successful outcome.',
  },
  'arthroscopy-recovery': {
    slug: 'arthroscopy-recovery',
    title: 'Arthroscopy Recovery',
    metaTitle: 'Arthroscopy Recovery Guide | Dr. Kshiteez Puri Nepal',
    metaDescription: 'Arthroscopic surgery recovery guide by Dr. Kshiteez Puri. Recovery timeline for knee and shoulder arthroscopy including meniscal surgery, ACL reconstruction, and rotator cuff repair.',
    h1: 'Arthroscopy Recovery — What to Expect',
    summary: 'Arthroscopy recovery is generally faster than open surgery, but the timeline varies significantly depending on the specific procedure performed.',
    introParagraphs: [
      'Arthroscopic surgery offers several advantages over traditional open surgery, including smaller incisions, less post-operative pain, and faster initial recovery.',
      'However, the overall recovery timeline depends on the procedure performed. Simple diagnostic arthroscopy has a much shorter recovery than ligament reconstruction or rotator cuff repair.',
      'Understanding your specific recovery timeline helps you plan accordingly and set realistic expectations.',
    ],
    sections: [
      {
        heading: 'Recovery by Procedure Type',
        content: [
          'Diagnostic arthroscopy: Recovery is rapid. Most patients return to daily activities within a few days and work within 1-2 weeks.',
          'Partial meniscectomy: Walking is allowed immediately. Return to sports in 4-6 weeks. Full recovery in 6-8 weeks.',
          'Meniscus repair: More restrictive recovery. Crutches for 4-6 weeks with limited weight-bearing. Return to sports in 4-6 months.',
          'ACL reconstruction: Crutches for 2-4 weeks. Return to sports in 6-12 months depending on rehabilitation progress.',
          'Rotator cuff repair: Sling for 4-6 weeks. Passive motion begins immediately. Return to overhead activities in 4-6 months.',
        ],
      },
    ],
    timeline: [
      { phase: 'Immediate Post-op', duration: 'Days 1-7', activities: ['Rest and elevation', 'Ice therapy', 'Pain management', 'Gentle range of motion'] },
      { phase: 'Early Recovery', duration: 'Weeks 1-4', activities: ['Progressive range of motion', 'Strengthening begins', 'Walking without crutches (most procedures)', 'Return to desk work'] },
      { phase: 'Intermediate Recovery', duration: 'Weeks 4-12', activities: ['Advanced strengthening', 'Sport-specific training', 'Full daily activities', 'Driving'] },
      { phase: 'Full Recovery', duration: 'Months 3-12', activities: ['Return to sport (reconstruction procedures)', 'Full strength restoration', 'Maintenance program'] },
    ],
    faqs: [
      { q: 'Is arthroscopy painful?', a: 'Arthroscopy is less painful than open surgery. Pain is managed with oral medications and ice therapy. Most patients stop regular pain medication within 1-2 weeks.' },
      { q: 'When can I drive after arthroscopy?', a: 'Driving can usually resume within a few days for left knee procedures and 1-2 weeks for right knee procedures, provided you are not taking narcotic pain medication.' },
      { q: 'How soon can I return to work after arthroscopy?', a: 'Desk work: 3-7 days for diagnostic arthroscopy, 1-2 weeks for meniscectomy, 2-4 weeks for reconstruction. Manual labor: 4-12 weeks depending on the procedure.' },
    ],
    relatedServices: ['arthroscopy', 'sports-injury-treatment'],
    tips: [
      'Ice therapy is most effective in the first 48-72 hours after surgery',
      'Keep your incision clean and dry until sutures are removed',
      'Follow all weight-bearing restrictions precisely',
      'Do not skip physical therapy appointments',
      'Notify your surgeon if you experience fever, increased pain, or wound drainage',
    ],
    ctaText: 'If you are scheduled for arthroscopic surgery, understanding the recovery process helps you prepare for a smooth recovery.',
  },
  'acl-recovery': {
    slug: 'acl-recovery',
    title: 'ACL Recovery',
    metaTitle: 'ACL Recovery Guide | Dr. Kshiteez Puri Nepal',
    metaDescription: 'Complete ACL reconstruction recovery guide by Dr. Kshiteez Puri. Recovery timeline, rehabilitation phases, and return-to-sport protocols for ACL surgery in Nepal.',
    h1: 'ACL Recovery — Timeline & Rehabilitation Guide',
    summary: 'ACL reconstruction recovery requires a structured rehabilitation program lasting 6-12 months. Understanding each phase helps you work toward a safe return to sport.',
    introParagraphs: [
      'ACL reconstruction is followed by a comprehensive rehabilitation program that progresses through distinct phases. Each phase has specific goals and milestones.',
      'The success of ACL reconstruction depends heavily on rehabilitation quality. Patients who commit to their rehabilitation program achieve better outcomes and lower re-injury rates.',
      'Return to sport decisions are based on objective criteria including strength testing, functional assessments, and sport-specific training milestones.',
    ],
    sections: [
      {
        heading: 'Phase 1: Protection & Motion (Weeks 0-6)',
        content: [
          'Goals: Protect the graft, regain full knee extension, reduce swelling, and achieve 90 degrees of flexion.',
          'Activities: Crutch walking (weight-bearing as tolerated), passive and active-assisted range of motion exercises, quadriceps activation exercises.',
          'Restrictions: No open-chain hamstring exercises, no deep squats, no running or jumping.',
        ],
      },
      {
        heading: 'Phase 2: Strengthening (Weeks 6-12)',
        content: [
          'Goals: Full range of motion, normal gait without crutches, improved strength and balance.',
          'Activities: Stationary cycling, closed-chain strengthening, balance and proprioception training, pool exercises.',
        ],
      },
      {
        heading: 'Phase 3: Advanced Training (Months 3-6)',
        content: [
          'Goals: Strength recovery (70-80% of uninjured side), running without pain, sport-specific movement patterns.',
          'Activities: Running program, plyometrics, agility drills, sport-specific training.',
        ],
      },
      {
        heading: 'Phase 4: Return to Sport (Months 6-12)',
        content: [
          'Goals: Full strength and function (90%+ of uninjured side), clearance for return to sport.',
          'Activities: Advanced sport-specific training, gradual return to competition.',
        ],
      },
    ],
    timeline: [
      { phase: 'Protection Phase', duration: 'Weeks 0-6', activities: ['Crutch walking', 'Range of motion exercises', 'Quadriceps activation', 'Swelling management'] },
      { phase: 'Strengthening Phase', duration: 'Weeks 6-12', activities: ['Full weight-bearing walking', 'Stationary cycling', 'Closed-chain strengthening', 'Balance training'] },
      { phase: 'Advanced Training', duration: 'Months 3-6', activities: ['Running', 'Plyometrics', 'Agility drills', 'Sport-specific training'] },
      { phase: 'Return to Sport', duration: 'Months 6-12', activities: ['Full sport participation', 'Strength maintenance', 'Injury prevention program'] },
    ],
    faqs: [
      { q: 'When can I walk normally after ACL reconstruction?', a: 'Most patients walk without crutches by 4-6 weeks after surgery. Normal gait pattern is typically achieved by 8-12 weeks.' },
      { q: 'When can I run after ACL reconstruction?', a: 'Running typically begins at 3-4 months after surgery, provided you have achieved strength and range of motion milestones.' },
      { q: 'What is the risk of re-injury after ACL reconstruction?', a: 'The risk of graft re-rupture is 5-15%. The risk of ACL injury to the opposite knee is also elevated. Completing a full rehabilitation program reduces re-injury risk.' },
    ],
    relatedServices: ['sports-injury-treatment', 'arthroscopy'],
    tips: [
      'Pre-operative rehabilitation (pre-hab) improves post-operative outcomes',
      'Do not rush the return-to-sport timeline',
      'Continue injury prevention exercises even after returning to sport',
      'Wear a functional brace during sport for the first 6-12 months if recommended',
      'Maintain quadriceps and hamstring strength long-term',
    ],
    ctaText: 'ACL reconstruction recovery is a marathon, not a sprint. With proper rehabilitation, most patients return to their pre-injury level of activity.',
  },
  'fracture-recovery': {
    slug: 'fracture-recovery',
    title: 'Fracture Recovery',
    metaTitle: 'Fracture Recovery Guide | Dr. Kshiteez Puri Nepal',
    metaDescription: 'Complete fracture recovery guide by Dr. Kshiteez Puri. Bone healing timeline, rehabilitation, nutrition for bone health, and return to activities after fractures.',
    h1: 'Fracture Recovery — Bone Healing & Rehabilitation',
    summary: 'Fracture healing is a complex biological process that requires time, proper nutrition, and appropriate rehabilitation. Understanding the healing process helps you support your recovery.',
    introParagraphs: [
      'Bone healing occurs in stages: inflammation, soft callus formation, hard callus formation, and bone remodeling. Each stage has specific requirements for optimal healing.',
      'The time required for fracture healing varies depending on the location, severity, your age, and overall health. Most fractures heal within 6-12 weeks.',
      'Following your surgeon\'s guidance regarding weight-bearing, immobilization, and activity restrictions is essential for proper healing.',
    ],
    sections: [
      {
        heading: 'Stages of Bone Healing',
        content: [
          'Inflammatory phase (Days 1-7): A blood clot forms around the fracture site, and inflammatory cells begin cleaning the area and initiating healing.',
          'Soft callus phase (Weeks 1-3): Cartilage and fibrous tissue form a soft bridge across the fracture gap, providing initial stability.',
          'Hard callus phase (Weeks 3-12): The soft callus is replaced by woven bone, creating a hard callus that provides structural stability.',
          'Remodeling phase (Months 3-24): Woven bone is gradually replaced by lamellar bone, and the bone reshapes to restore its original structure and strength.',
        ],
      },
    ],
    timeline: [
      { phase: 'Inflammatory Phase', duration: 'Days 1-7', activities: ['Immobilization', 'Pain and swelling management', 'Rest and elevation'] },
      { phase: 'Soft Callus Formation', duration: 'Weeks 1-3', activities: ['Continued immobilization', 'Gentle range of motion of adjacent joints', 'Pain-controlled movement'] },
      { phase: 'Hard Callus Formation', duration: 'Weeks 3-12', activities: ['Progressive weight-bearing', 'Physical therapy', 'Strengthening exercises'] },
      { phase: 'Bone Remodeling', duration: 'Months 3-24', activities: ['Full activities', 'Continued strengthening', 'Return to sport'] },
    ],
    faqs: [
      { q: 'What slows down bone healing?', a: 'Smoking, poor nutrition (especially calcium and vitamin D deficiency), diabetes, advanced age, certain medications, and severe injuries can slow bone healing.' },
      { q: 'How can I speed up fracture healing?', a: 'Eat a balanced diet rich in calcium, vitamin D, and protein. Avoid smoking. Follow weight-bearing restrictions. Attend all follow-up appointments.' },
      { q: 'When can I return to sports after a fracture?', a: 'Return to sport depends on the fracture location and severity. Most lower extremity fractures require 3-6 months before return to high-impact activities.' },
    ],
    relatedServices: ['fracture-management', 'trauma-care'],
    tips: [
      'Do not smoke — smoking significantly delays bone healing',
      'Consume adequate calcium (1000-1200 mg daily) and vitamin D',
      'Protein intake supports bone healing — aim for 1-1.5g per kg of body weight',
      'Follow all weight-bearing restrictions precisely',
      'Attend scheduled X-ray follow-ups to monitor healing progression',
    ],
    ctaText: 'Proper fracture care and rehabilitation are essential for optimal healing. Follow your treatment plan for the best outcome.',
  },
};
