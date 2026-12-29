export interface AcademicDivision {
  id: string
  code: string
  title: string
  ages: string
  grades: string
  summary: string
  philosophy: string
  highlights: string[]
  curriculum: string
  imageKey: 'ecdLearning' | 'primaryClass' | 'secondaryScience'
}

export interface LeadershipMember {
  name: string
  role: string
  credentials: string
  bio: string
  imageKey: 'principalPortrait' | 'leadershipMale' | 'introTeacher'
}

export interface Testimonial {
  quote: string
  author: string
  relation: string
  division: string
}

export interface StatisticItem {
  value: number
  suffix: string
  label: string
  note: string
}

export interface FaqItem {
  question: string
  answer: string
}

export const SCHOOL_STATS: StatisticItem[] = [
  {
    value: 940,
    suffix: '+',
    label: 'Student Community',
    note: 'Illustrative enrolment across ECD to Upper Sixth',
  },
  {
    value: 92,
    suffix: '',
    label: 'Qualified Educators',
    note: 'Illustrative specialist & pastoral faculty (1:10 ratio)',
  },
  {
    value: 34,
    suffix: '+',
    label: 'Academic Programmes',
    note: 'Cambridge & ZIMSEC pathways, STEM, Arts & Languages',
  },
  {
    value: 48,
    suffix: '',
    label: 'Co-Curricular Societies',
    note: 'Sports, performing arts, debate, robotics & conservation',
  },
]

export const ACADEMIC_DIVISIONS: AcademicDivision[] = [
  {
    id: 'ecd',
    code: '01',
    title: 'Early Childhood Development',
    ages: 'Ages 3 – 5',
    grades: 'Reception, ECD A & ECD B',
    summary:
      'A serene, inquiry-rich sanctuary where curiosity, language, numeracy, and social confidence blossom through structured play and outdoor discovery.',
    philosophy:
      'Inspired by Reggio Emilia and grounded in Zimbabwean storytelling, nature, and multilingual foundations (English, Shona, and introductory French).',
    highlights: [
      'Dedicated sunlit studios opening directly onto botanical play gardens',
      'Small classes capped at 16 children with a lead educator and learning specialist',
      'Foundational phonics, sensory numeracy, music, and swimming readiness',
    ],
    curriculum: 'Cambridge Early Years Framework & Zimbabwean Cultural Foundations',
    imageKey: 'ecdLearning',
  },
  {
    id: 'primary',
    code: '02',
    title: 'Primary School',
    ages: 'Ages 6 – 12',
    grades: 'Grade 1 to Grade 7',
    summary:
      'Rigorous literacy, mathematical reasoning, scientific inquiry, and expressive arts designed to build articulate, independent thinkers.',
    philosophy:
      'Every child is known by name and mentored closely. We balance disciplined foundational mastery with creative project work, coding, and outdoor stewardship.',
    highlights: [
      'Specialist teaching in Science, Computing, Shona, French, Visual Arts & Music',
      'Individualized reading and mathematics mentorship tracked termly',
      'Outdoor leadership camps across Nyanga, Matopos, and Lake Chivero',
    ],
    curriculum: 'Cambridge Primary Progression & ZIMSEC Grade 7 Readiness',
    imageKey: 'primaryClass',
  },
  {
    id: 'secondary',
    code: '03',
    title: 'Secondary & Sixth Form',
    ages: 'Ages 13 – 18',
    grades: 'Form 1 to Upper Sixth',
    summary:
      'An ambitious pre-university scholar community preparing young African leaders for leading global universities and purposeful lives of impact.',
    philosophy:
      'Seminar-style discourse, advanced laboratory research, ethical leadership, and tailored university counselling for Zimbabwe, South Africa, the UK, Europe, and North America.',
    highlights: [
      'Cambridge IGCSE, AS & A-Level pathways alongside selected ZIMSEC honours',
      'Dedicated Physics, Chemistry, Biology, Robotics & Environmental Science labs',
      'Global university advisory, Oxbridge & Ivy League preparation, and scholarship coaching',
    ],
    curriculum: 'Cambridge IGCSE & International AS/A-Levels',
    imageKey: 'secondaryScience',
  },
]

export const WHY_AURELIA_PILLARS = [
  {
    number: '01',
    title: 'Academic Distinction',
    description:
      'Consistent 98%+ Cambridge IGCSE and A-Level pass rates driven by intellectual curiosity, seminar inquiry, and scholarly mentorship rather than rote memorisation.',
  },
  {
    number: '02',
    title: 'Individual Student Development',
    description:
      'With an average class size of 18 and a dedicated personal tutor for every learner, we recognise each student’s distinct temperament, pace, and promise.',
  },
  {
    number: '03',
    title: 'Modern Learning Environments',
    description:
      'Purpose-built stone, timber, and glass academic studios across 18 hectares in Borrowdale Brooke—designed for natural light, calm focus, and collaboration.',
  },
  {
    number: '04',
    title: 'Distinguished Educators',
    description:
      'Our faculty comprises Zimbabwean and international subject specialists, examiners, and published researchers deeply invested in lifelong mentorship.',
  },
  {
    number: '05',
    title: 'Leadership & Character',
    description:
      'Rooted in Unhu/Ubuntu, our pastoral House system and community fellowships cultivate integrity, empathy, civic courage, and servant leadership.',
  },
  {
    number: '06',
    title: 'Technology-Integrated Learning',
    description:
      'From robotics and computational thinking to digital humanities and sustainable engineering, students engage technology as thoughtful creators.',
  },
]

export const CAMPUS_SPACES = [
  {
    title: 'The Nyasha Moyo Research Library',
    category: 'Academic Heart',
    description:
      'A double-height oak and sandstone sanctuary housing over 24,000 volumes, quiet seminar alcoves, digital archives, and sunlit reading terraces.',
    imageKey: 'campusLibrary' as const,
  },
  {
    title: 'Innovation & Science Pavilion',
    category: 'STEM & Research',
    description:
      'Five specialist laboratories for Chemistry, Biology, Physics, Robotics, and Environmental Engineering equipped for university-grade experimentation.',
    imageKey: 'secondaryScience' as const,
  },
  {
    title: 'Borrowdale Grounds & Pavilions',
    category: 'Architecture & Nature',
    description:
      'Eighteen hectares of jacaranda-lined walkways, indigenous msasa woodlands, shaded courtyards, and contemporary architectural pavilions.',
    imageKey: 'campusArchitecture' as const,
  },
  {
    title: 'Championship Sports Fields',
    category: 'Athletics & Wellbeing',
    description:
      'International-standard cricket oval, AstroTurf hockey pitch, six tennis courts, heated 25m aquatic centre, and athletics track.',
    imageKey: 'sportsAthletics' as const,
  },
  {
    title: 'Conservatoire & Fine Arts Wing',
    category: 'Arts & Culture',
    description:
      'Acoustically engineered rehearsal rooms, marimba and orchestral ensembles, ceramics kiln studio, and a 420-seat performance theatre.',
    imageKey: 'artsMusic' as const,
  },
  {
    title: 'Outdoor Learning Courtyards',
    category: 'Holistic Learning',
    description:
      'Botanical teaching gardens, solar-powered eco-classroom, and shaded amphitheatres where literature, ecology, and debate move outdoors.',
    imageKey: 'outdoorCampus' as const,
  },
]

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Aurelia Academy gave our daughter far more than remarkable A-Level results. It gave her poise, intellectual fearlessness, and a deep pride in her Zimbabwean heritage as she stepped onto campus at the University of Cape Town.',
    author: 'Dr. Tendai & Mrs. Rumbidzai Chikwanda',
    relation: 'Parents of Anesu (Class of 2025) & Kuda (Form 3)',
    division: 'Secondary & Sixth Form',
  },
  {
    quote:
      'What distinguishes Aurelia is the unhurried attention teachers give to each child. Our son arrived shy in Grade 2; today he debates in front of the whole school, plays marimba, and genuinely loves morning lessons.',
    author: 'Farai Mupfumi',
    relation: 'Parent of Tinashe (Grade 6)',
    division: 'Primary School',
  },
  {
    quote:
      'In our Science and Literature seminars, teachers never simply hand us answers—they challenge us to question, research, and defend our ideas with clarity and respect. It feels like a small university community.',
    author: 'Tariro Ndlovu',
    relation: 'Head Prefect, Upper Sixth (2026)',
    division: 'Student Voice',
  },
]

export const LEADERSHIP_TEAM: LeadershipMember[] = [
  {
    name: 'Dr. Nyarai Mukamba',
    role: 'Head of School & Principal',
    credentials: 'PhD Educational Leadership (University of Oxford), MEd (UZ)',
    bio: 'With over twenty-two years leading independent schools in Southern Africa and the United Kingdom, Dr. Mukamba champions an education that marries global academic rigour with distinctly African wisdom and service.',
    imageKey: 'principalPortrait',
  },
  {
    name: 'Mr. Simbarashe Gumbo',
    role: 'Deputy Head — Academics',
    credentials: 'MSc Applied Mathematics (Wits), PGCE (Cambridge)',
    bio: 'A Cambridge International senior examiner and curriculum strategist, Mr. Gumbo oversees academic standards, faculty research fellowships, and university pathways across Primary and Secondary divisions.',
    imageKey: 'leadershipMale',
  },
  {
    name: 'Mrs. Chiedza Mutasa',
    role: 'Head of Junior School & ECD',
    credentials: 'MEd Early Childhood & Literacy (Stellenbosch), BEd Hons',
    bio: 'Renowned for her work in bilingual foundational literacy and inquiry-based pedagogy, Mrs. Mutasa leads our Early Childhood and Primary campuses with warmth, precision, and creative joy.',
    imageKey: 'introTeacher',
  },
]

export const CORE_VALUES = [
  {
    title: 'Unhu / Ubuntu',
    subtitle: 'Humanity & Belonging',
    description:
      'We believe excellence is incomplete without empathy. Every scholar learns that their dignity is woven into the wellbeing of their community.',
  },
  {
    title: 'Intellectual Courage',
    subtitle: 'Curiosity & Rigour',
    description:
      'We cultivate independent thinkers who ask probing questions, welcome constructive debate, and pursue truth with discipline and humility.',
  },
  {
    title: 'Principled Integrity',
    subtitle: 'Character in Action',
    description:
      'Whether on the sports field, in the examination hall, or in public leadership, Aurelia students are guided by honesty, accountability, and grace.',
  },
  {
    title: 'Stewardship',
    subtitle: 'Land & Future',
    description:
      'Rooted in Zimbabwe’s natural beauty, we champion environmental responsibility, creative sustainability, and thoughtful service to the continent.',
  },
]

export const ADMISSIONS_STEPS = [
  {
    step: '01',
    title: 'Initial Enquiry & Prospectus',
    description:
      'Submit an online enquiry or speak with our Admissions Registrar to receive our latest prospectus, fee schedule, and termly entry availability.',
  },
  {
    step: '02',
    title: 'Private Campus Tour',
    description:
      'Experience Aurelia Academy in person during a weekday morning. Meet our Heads of Division, observe live lessons, and walk the Borrowdale grounds.',
  },
  {
    step: '03',
    title: 'Formal Application',
    description:
      'Complete the application dossier accompanied by the applicant’s birth certificate, most recent two school reports, and a confidential reference.',
  },
  {
    step: '04',
    title: 'Assessment & Family Conversation',
    description:
      'Prospective learners participate in an age-appropriate readiness session (play-based observation for ECD; literacy, numeracy & reasoning for Primary/Secondary) alongside a welcoming family interview.',
  },
  {
    step: '05',
    title: 'Offer & Enrolment',
    description:
      'Successful families receive a formal Letter of Offer within ten working days. Acceptance secures your child’s place and initiates our Orientation Programme.',
  },
]

export const ADMISSIONS_FAQS: FaqItem[] = [
  {
    question: 'When should we apply for entry to Aurelia Academy?',
    answer:
      'We recommend submitting your enquiry 9 to 18 months ahead of your intended year of entry, particularly for Reception/ECD A, Grade 1, Form 1, and Lower Sixth. Mid-year transfers are considered where spaces arise.',
  },
  {
    question: 'Which examination boards does Aurelia Academy follow?',
    answer:
      'Aurelia Academy is an accredited Cambridge Assessment International Education centre offering Cambridge Early Years, Primary, Lower Secondary, IGCSE, and International AS & A-Levels, alongside optional ZIMSEC pathways for families seeking dual qualification.',
  },
  {
    question: 'Are merit scholarships and bursaries available?',
    answer:
      'Yes. Each year the Aurelia Foundation awards a select number of Academic, Performing Arts, and Sporting Scholarships for Form 1 and Lower Sixth entrants, as well as means-tested Ubuntu Bursaries.',
  },
  {
    question: 'Does the school provide transport or boarding facilities?',
    answer:
      'Aurelia Academy operates supervised, GPS-tracked morning and afternoon shuttle routes across northern and central Harare (Borrowdale, Highlands, Mount Pleasant, Avondale, Chisipite, and Greendale). Weekly boarding is available for Secondary students from Form 1 to Upper Sixth.',
  },
  {
    question: 'How are international and returning diaspora families supported?',
    answer:
      'Our Admissions and Pastoral offices regularly welcome diplomatic, expatriate, and returning Zimbabwean families. Virtual campus tours, remote assessments, and tailored curriculum bridging ensure a seamless transition.',
  },
]
