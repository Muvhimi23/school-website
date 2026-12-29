export interface NewsArticle {
  slug: string
  title: string
  category: 'Academics' | 'Campus Life' | 'Arts & Culture' | 'Sports' | 'Community'
  date: string
  readTime: string
  author: string
  authorRole: string
  excerpt: string
  imageKey:
    | 'secondaryScience'
    | 'artsMusic'
    | 'sportsAthletics'
    | 'campusLibrary'
    | 'outdoorCampus'
    | 'campusArchitecture'
  featured?: boolean
  pullQuote: string
  content: string[]
}

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    slug: 'aurelia-scholars-excel-cambridge-international-distinctions',
    title: 'Aurelia Sixth Form Scholars Earn Top-in-Zimbabwe Cambridge Distinctions',
    category: 'Academics',
    date: '14 November 2026',
    readTime: '4 min read',
    author: 'Office of Academic Affairs',
    authorRole: 'Harare Campus',
    excerpt:
      'Our Upper Sixth cohort has achieved a 99.1% pass rate across Cambridge International A-Levels, with three scholars recognised among the highest-achieving candidates in Southern Africa.',
    imageKey: 'secondaryScience',
    featured: true,
    pullQuote:
      'True academic distinction is never merely about grades; it is the quiet confidence of young minds who know how to think rigorously and serve generously.',
    content: [
      'Aurelia Academy is proud to celebrate the remarkable achievements of our Class of 2026 in the Cambridge International AS and A-Level examinations. Across 22 specialist subjects spanning the Sciences, Humanities, Mathematics, and Fine Arts, 64% of all entries earned A* or A grades.',
      'Three Aurelia scholars—Tariro Ndlovu (Chemistry and Mathematics), Kudakwashe Mberi (Economics), and Chloe Machingura (English Literature)—received Cambridge Outstanding Learner commendations for achieving the highest marks in Zimbabwe in their respective disciplines.',
      'Dr. Nyarai Mukamba, Head of School, commended both the graduates and their faculty mentors: “These results reflect years of patient dialogue, laboratory inquiry, and pastoral care. Equally inspiring is where our students are heading next—with offers spanning the University of Cape Town, Stellenbosch, Oxford, Edinburgh, Toronto, and leading medical and engineering faculties across the continent.”',
      'Beyond examination halls, the graduating cohort led twelve student-initiated outreach fellowships across Harare, mentoring primary readers in neighbouring communities and designing solar-powered rainwater filtration prototypes in the Innovation Pavilion.',
    ],
  },
  {
    slug: 'annual-marimba-and-chamber-evening-under-the-jacarandas',
    title: 'An Evening of Marimba, Strings, and Spoken Word Under the Jacarandas',
    category: 'Arts & Culture',
    date: '28 October 2026',
    readTime: '3 min read',
    author: 'Tendai Chiweshe',
    authorRole: 'Director of Performing Arts',
    excerpt:
      'Over 500 parents, alumni, and guests gathered in the Borrowdale Amphitheatre for our annual Spring Gala celebrating Zimbabwean musical heritage alongside classical chamber repertoire.',
    imageKey: 'artsMusic',
    pullQuote:
      'When traditional Shona mbira rhythms converse with a string quartet under Harare’s evening sky, students discover that heritage and modernity belong together.',
    content: [
      'As the purple jacaranda canopy settled into dusk over the Borrowdale Amphitheatre, Aurelia Academy’s Senior Marimba Ensemble opened our annual Spring Arts Gala with an original composition written by Form 5 music scholars.',
      'The programme wove together traditional Zimbabwean percussion, classical strings, contemporary choral works, and original poetry performed by Primary and Secondary students. For the first time, our Junior String Orchestra collaborated with visiting Harare jazz percussionists in a moving finale.',
      'Alongside the live performances, guests toured the Fine Arts Atrium exhibition showcasing Grade 7 to Upper Sixth stone sculpture, botanical printmaking, and architectural sketches inspired by Great Zimbabwe.',
      'Proceeds from the gala’s voluntary patronage programme will fund new instruments for our community music partnership with two local primary schools in Harare North.',
    ],
  },
  {
    slug: 'inaugural-southern-african-sustainable-architecture-symposium',
    title: 'Inaugurating the Nyasha Moyo Research Library & Eco-Courtyard',
    category: 'Campus Life',
    date: '09 October 2026',
    readTime: '5 min read',
    author: 'Editorial Desk',
    authorRole: 'Aurelia Chronicle',
    excerpt:
      'Crafted from locally quarried sandstone, sustainably harvested Zimbabwean timber, and passive solar shading, our expanded library sanctuary sets a new benchmark for campus architecture.',
    imageKey: 'campusLibrary',
    pullQuote:
      'Architecture teaches quietly every day: spaces filled with daylight, natural timber, and calm proportion invite deeper thought.',
    content: [
      'Following fourteen months of thoughtful construction led by Harare architects and master stonemasons, Aurelia Academy has officially opened the expanded Nyasha Moyo Research Library and adjoining Eco-Courtyard.',
      'Designed around passive cross-ventilation and generous northern daylight, the double-height reading room houses more than 24,000 print volumes, quiet seminar pods for Sixth Form research, and an archival collection dedicated to Southern African literature and history.',
      'Students from Grade 5 through Upper Sixth participated in shaping the courtyard’s indigenous botanical planting scheme, selecting drought-resilient msasa, wild olive, and aloe species that support local birdlife.',
      'The library now remains open until 18:00 on weekdays for supervised twilight study, book clubs, and visiting author dialogues.',
    ],
  },
  {
    slug: 'girls-first-xi-hockey-regional-invitational-triumph',
    title: 'First XI Hockey & Athletics Squads Shine at Harare Invitational',
    category: 'Sports',
    date: '19 September 2026',
    readTime: '3 min read',
    author: 'Coach Tatenda Sibanda',
    authorRole: 'Director of Sport & Wellbeing',
    excerpt:
      'Disciplined teamwork, composure under pressure, and exemplary sportsmanship defined Aurelia’s standout weekend across hockey, swimming, and track events.',
    imageKey: 'sportsAthletics',
    pullQuote:
      'We measure sporting success not only by the scoreboard, but by the grace, resilience, and camaraderie our teams carry off the pitch.',
    content: [
      'Aurelia Academy’s First XI Girls’ Hockey squad remained unbeaten across four intense matches at the Harare Independent Schools Invitational, clinching the festival trophy with a disciplined 2–0 victory in the final.',
      'Simultaneously, our Junior and Senior Athletics teams posted eleven personal bests across the 400m, 1500m, and high jump events, earning three provincial selection invitations.',
      'Our sports philosophy emphasises lifelong physical literacy, injury-preventive conditioning, and inclusive participation so every learner—whether competing at First Team level or discovering a new discipline—finds belonging on the field.',
    ],
  },
  {
    slug: 'outdoor-ecology-fellowship-eastern-highlands-expedition',
    title: 'Form 4 Geography & Biology Scholars Return from Nyanga Ecology Expedition',
    category: 'Community',
    date: '02 September 2026',
    readTime: '4 min read',
    author: 'Dr. Blessing Zhou',
    authorRole: 'Head of Sciences',
    excerpt:
      'Five days of watershed sampling, alpine flora mapping, and leadership reflection in Zimbabwe’s Eastern Highlands brought classroom science vividly to life.',
    imageKey: 'outdoorCampus',
    pullQuote:
      'Stepping beyond textbooks into Zimbabwe’s highlands transforms environmental science from theory into personal stewardship.',
    content: [
      'Forty-two Form 4 scholars spent five days in Nyanga conducting primary hydrological fieldwork, documenting endemic montane plant species, and collaborating with conservation rangers.',
      'Working in small research teams, students collected water quality telemetry along mountain streams and presented their findings during an evening symposium back at base camp.',
      'The annual expedition is a cornerstone of Aurelia’s Secondary enrichment curriculum, pairing scientific rigour with campfire reflection, resilience, and team leadership.',
    ],
  },
  {
    slug: 'open-morning-2027-admissions-welcome',
    title: 'Welcoming Prospective Families to Our Autumn Open Morning',
    category: 'Campus Life',
    date: '18 August 2026',
    readTime: '2 min read',
    author: 'Admissions Office',
    authorRole: 'Aurelia Academy',
    excerpt:
      'Prospective parents and children are invited to tour our ECD, Primary, and Secondary campuses, meet faculty leaders, and experience Aurelia’s warmth firsthand.',
    imageKey: 'campusArchitecture',
    pullQuote:
      'Choosing a school is choosing a community that will help shape your child’s voice, values, and imagination for decades to come.',
    content: [
      'Our upcoming Open Mornings offer families an unhurried window into daily life at Aurelia Academy. Guests are guided by Student Ambassadors through live classrooms, the Innovation Pavilion, our ECD botanical studios, and the Research Library.',
      'Following the campus walk, Dr. Nyarai Mukamba and our Heads of Division host an informal morning tea in the Courtyard Pavilion to answer questions on curriculum, pastoral care, scholarships, and entry timelines.',
      'Spaces for private weekday tours are available year-round by appointment through our Admissions page.',
    ],
  },
]
