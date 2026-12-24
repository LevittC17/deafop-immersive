export type Course = {
  id: string
  title: string
  collection: string
  summary: string
  videoCount?: string
  topics: string[]
  type: 'course' | 'learning unit'
}

export type Pathway = {
  id: string
  number: string
  title: string
  shortTitle: string
  description: string
  accent: 'blue' | 'green' | 'gold'
  icon: string
  courses: Course[]
  note?: string
}

export const pathways: Pathway[] = [
  {
    id: 'life-career',
    number: '01',
    title: 'Life skills & career readiness',
    shortTitle: 'Life & career',
    description: 'Build confidence, work with others, and explore what comes next.',
    accent: 'blue',
    icon: '↗',
    courses: [
      {
        id: 'sports-life-skills',
        title: 'Sports Life Skills',
        collection: 'Life & Employability Skills',
        summary: 'A video collection covering confidence, teamwork, leadership, decision-making, career exploration, and earning through skills.',
        videoCount: '10 videos listed',
        topics: ['Self-mastery', 'Self-confidence', 'Teamwork', 'Leadership & responsibility', 'Smart decision-making', 'Time management', 'Career exploration', 'Entrepreneurship through skills'],
        type: 'course',
      },
      {
        id: 'basic-digital-skills',
        title: 'Basic Digital Skills',
        collection: 'Life & Employability Skills',
        summary: 'Practical digital learning, communication, content creation, and job-search topics.',
        videoCount: '6 videos listed',
        topics: ['Digital confidence, access & safety', 'Digital tools for learning', 'Creating digital content', 'Digital communication', 'Digital selling and job search'],
        type: 'course',
      },
    ],
  },
  {
    id: 'vocational-emerging',
    number: '02',
    title: 'Vocational & emerging skills',
    shortTitle: 'Vocational skills',
    description: 'Learn by making, practising, and turning useful skills into something real.',
    accent: 'green',
    icon: '✳',
    courses: [
      {
        id: 'pastry-life-skills',
        title: 'Pastry Life Skills',
        collection: 'Life & Employability Skills',
        summary: 'Video lessons on baking foundations, techniques, decoration, and developing a baking idea.',
        videoCount: '10 videos listed',
        topics: ['Introduction to pastry and baking', 'Baking ingredients', 'Mixing methods', 'Sponge cake', 'Low-cost baking equipment', 'Cake decoration', 'Pitching a baking idea'],
        type: 'course',
      },
      {
        id: 'detergent-making',
        title: 'Detergent Making',
        collection: 'Life & Employability Skills',
        summary: 'A practical video collection covering materials, measurements, mixing, packaging, and formulations.',
        videoCount: '7 videos listed',
        topics: ['Introduction to detergent formulation', 'Raw materials', 'Disinfectant', 'Liquid detergent', 'Measurement and mixing', 'Packaging'],
        type: 'course',
      },
    ],
  },
  {
    id: 'entrepreneurship-income',
    number: '03',
    title: 'Entrepreneurship & income readiness',
    shortTitle: 'Business & income',
    description: 'Explore how skills, ideas, and digital tools can connect to income opportunities.',
    accent: 'gold',
    icon: '✦',
    note: 'These are related learning units from existing library collections, not a new standalone course list.',
    courses: [
      {
        id: 'earning-through-skills',
        title: 'Entrepreneurship & Earning Through Skills',
        collection: 'Sports Life Skills',
        summary: 'A learning unit listed within the Sports Life Skills collection.',
        topics: ['Entrepreneurship', 'Earning through skills'],
        type: 'learning unit',
      },
      {
        id: 'pitching-baking-idea',
        title: 'Pitching Your Baking Idea & Next Steps',
        collection: 'Pastry Life Skills',
        summary: 'A learning unit listed within the Pastry Life Skills collection.',
        topics: ['Presenting a baking idea', 'Next steps'],
        type: 'learning unit',
      },
      {
        id: 'digital-selling-and-job-search',
        title: 'Digital Selling, Job Search & Professional Identity',
        collection: 'Basic Digital Skills',
        summary: 'A learning unit listed within the Basic Digital Skills collection.',
        topics: ['Digital selling', 'Job search', 'Professional identity'],
        type: 'learning unit',
      },
    ],
  },
]

export const additionalLibraryItems = [
  'Form 4 Agriculture',
  'Form 4 Biology',
  'Form 4 Computer Studies',
  'Form 4 KSL',
  'Kenyan Sign Language vocabulary and reference videos',
  'City Girl (Seasons 1 and 2) and Silent Cry',
]

export const partners = [
  { name: 'Dovetail Impact', logo: '/assets/partners/dovetail.png', href: 'https://dovetailimpact.org/' },
  { name: 'Voice', logo: '/assets/partners/voice.png', href: 'https://voice.global/' },
  { name: 'AmplifyChange', logo: '/assets/partners/amplifychange.png', href: 'https://amplifychange.org/' },
  { name: 'UAF-Africa', logo: '/assets/partners/uaf-africa.png', href: 'https://www.uaf-africa.org/' },
  { name: 'Safaricom Foundation', logo: '/assets/partners/safaricom-foundation.png', href: 'https://www.safaricomfoundation.org/' },
  { name: 'Metis Collective', logo: '/assets/partners/metis-collective.png', href: 'https://www.metiscollective.org/' },
  { name: 'Mighty Ally', logo: '/assets/partners/mighty-ally.png', href: 'https://mightyally.org/' },
  { name: 'EdTech Hub', logo: '/assets/partners/edtech-hub.png', href: 'https://edtechhub.org/' },
  { name: 'Empow-Her', logo: '/assets/partners/empow-her.png', href: 'https://empow-her.com/' },
  { name: 'AT Innovate Now', logo: '/assets/partners/at-innovate-now.png', href: 'https://atinnovatenow.com/' },
  { name: 'The Pollination Project', logo: '/assets/partners/pollination-project.png', href: 'https://thepollinationproject.org/' },
]
