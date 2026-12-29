export interface MediaAsset {
  url: string
  alt: string
}

export type MediaKey =
  | 'heroCampus'
  | 'introTeacher'
  | 'ecdLearning'
  | 'primaryClass'
  | 'secondaryScience'
  | 'campusLibrary'
  | 'campusArchitecture'
  | 'sportsAthletics'
  | 'artsMusic'
  | 'principalPortrait'
  | 'leadershipMale'
  | 'outdoorCampus'

export const MEDIA: Record<MediaKey, MediaAsset> = {
  heroCampus: {
    url: 'https://images.unsplash.com/photo-1755705152670-0cfe7829fd0e?auto=format&fit=crop&w=1800&q=85',
    alt: 'Smiling African students standing together outdoors on a sunlit green campus lawn beside a modern building',
  },
  introTeacher: {
    url: 'https://images.unsplash.com/photo-1744809482817-9a9d4fc280af?auto=format&fit=crop&w=1400&q=85',
    alt: 'African educator teaching and engaging students at the front of a bright classroom',
  },
  ecdLearning: {
    url: 'https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=1400&q=85',
    alt: 'Young African children writing and learning together at a bright sunlit classroom table',
  },
  primaryClass: {
    url: 'https://images.unsplash.com/photo-1567057419565-4349c49d8a04?auto=format&fit=crop&w=1400&q=85',
    alt: 'African primary school students in green uniforms studying and writing at wooden desks in a sunlit classroom',
  },
  secondaryScience: {
    url: 'https://images.unsplash.com/photo-1631816289147-8030d6ca1f74?auto=format&fit=crop&w=1400&q=85',
    alt: 'Student scientist in a white lab coat examining specimens on a modern laboratory microscope',
  },
  campusLibrary: {
    url: 'https://images.unsplash.com/photo-1756037020659-6f9d3418f6b6?auto=format&fit=crop&w=1600&q=85',
    alt: 'Bright modern library interior with warm wooden bookshelves, reading tables, and natural daylight windows',
  },
  campusArchitecture: {
    url: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?auto=format&fit=crop&w=1600&q=85',
    alt: 'Modern brick and glass academic campus building framed by manicured green lawns and trees',
  },
  sportsAthletics: {
    url: 'https://images.unsplash.com/photo-1787532799664-d1717430da70?auto=format&fit=crop&w=1600&q=85',
    alt: 'African youth athletes competing on a lush green playing field',
  },
  artsMusic: {
    url: 'https://images.unsplash.com/photo-1757085242652-f8cd4d3de889?auto=format&fit=crop&w=1400&q=85',
    alt: 'African students painting on tabletop easels together in a sunlit fine arts studio',
  },
  principalPortrait: {
    url: 'https://images.unsplash.com/photo-1573497019418-b400bb3ab074?auto=format&fit=crop&w=1200&q=85',
    alt: 'Dr. Nyarai Mukamba, Head of School and Principal at Aurelia Academy',
  },
  leadershipMale: {
    url: 'https://images.unsplash.com/photo-1616805765352-beedbad46b2a?auto=format&fit=crop&w=1200&q=85',
    alt: 'Mr. Simbarashe Gumbo, Deputy Head of Academics at Aurelia Academy',
  },
  outdoorCampus: {
    url: 'https://images.unsplash.com/photo-1659994833931-ff29b139a963?auto=format&fit=crop&w=1600&q=85',
    alt: 'Students smiling and collaborating with notebooks on a green campus lawn in front of an academic hall',
  },
}
