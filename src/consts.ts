// Single source of truth for identity, links and SEO copy.
// Edit here first — pages, meta tags and JSON-LD all read from this file.

export const SITE = {
  url: 'https://mohamedazouz.com',
  name: 'Mohamed Azouz',
  locale: 'en_GB',
  lang: 'en-GB',
  ogImage: '/og.png',
  ogImageAlt: 'Mohamed Azouz · Engineering Leader · Agentic AI · Platforms at Scale · London',
} as const;

export const PERSON = {
  name: 'Mohamed Azouz',
  givenName: 'Mohamed',
  familyName: 'Azouz',
  // Headline is positioning, shown on Home and About: broad on purpose (no single domain,
  // no title claim). jobTitle sits next to worksFor (Skydance) in JSON-LD, so it is the
  // actual title held there.   keeps each phrase on one line when it wraps on mobile.
  headline: 'Engineering Leader · Agentic AI · Platforms at Scale · London',
  jobTitle: 'Engineering Manager',
  description:
    'Engineering leader in London building large-scale streaming platforms and championing AI-driven development and agentic AI. People and culture first.',
  email: 'me@mohamedazouz.com',
  city: 'London',
  country: 'GB',
  employer: { name: 'Skydance', url: 'https://www.skydance.com' },
  alumniOf: { name: 'Cairo University', url: 'https://cu.edu.eg' },
  knowsAbout: [
    'Engineering Leadership',
    'Engineering Management',
    'Team Building',
    'Mentoring',
    'Agentic AI',
    'AI Agents',
    'AI-Driven Development',
    'Large Language Models',
    'Video Streaming',
    'Content Delivery Networks',
    'Platform Engineering',
    'Distributed Systems',
    'Cloud Infrastructure',
    'Amazon Web Services',
    'Kubernetes',
    'Site Reliability Engineering',
    'Observability',
    'Go',
    'Python',
  ],
} as const;

export const LINKS = {
  github: 'https://github.com/mohamedazouz',
  linkedin: 'https://www.linkedin.com/in/mohamedazouz/',
  email: `mailto:${PERSON.email}`,
  awsVideo: 'https://www.youtube.com/watch?v=pOsngPbuzrU',
} as const;

// Public AWS "This Is My Architecture" episode that Mohamed presented (on AWS's YouTube
// channel). Marked up as Person.subjectOf so search engines tie the name to this person.
export const AWS_VIDEO = {
  name: 'Delivery Hero: Build a Single Source of Truth for all Company Data',
  description:
    "AWS This Is My Architecture: Mohamed Azouz explains Delivery Hero's company-wide data platform on AWS.",
  url: LINKS.awsVideo,
  embedUrl: 'https://www.youtube.com/embed/pOsngPbuzrU',
  thumbnailUrl: 'https://i.ytimg.com/vi/pOsngPbuzrU/hqdefault.jpg',
  // Google requires a full ISO 8601 datetime with time zone (value from the YouTube page).
  uploadDate: '2018-12-31T10:24:45-08:00',
  publisher: 'Amazon Web Services',
} as const;

// Per-page SEO copy. Titles < 60 chars, descriptions 150–160 chars.
export const PAGES = {
  home: {
    title: 'Mohamed Azouz · Engineering Leader & AI, London',
    description:
      'Mohamed Azouz is a London-based engineering manager at Skydance, leading teams that build large-scale video streaming platforms and championing agentic AI.',
  },
  about: {
    title: 'About Mohamed Azouz · Engineering Leader in London',
    description:
      'Engineering leader with 15+ years across Skydance, Delivery Hero and Zalando. People-first leadership, streaming at scale and agentic AI in engineering.',
  },
  articles: {
    title: 'Articles · Mohamed Azouz',
    description:
      'Notes by Mohamed Azouz on engineering leadership, streaming platforms at scale, AI-driven development and building with agentic AI. First post coming soon.',
  },
  notFound: {
    title: 'Page not found · Mohamed Azouz',
    description:
      'This page does not exist. Head back to the home page of Mohamed Azouz, engineering leader in London working on streaming platforms and agentic AI.',
  },
} as const;

export const NAV = [
  { href: '/about/', label: 'About' },
  { href: '/articles/', label: 'Articles' },
] as const;

export const CAREER = [
  { years: '2022 — now', role: 'Engineering Manager', org: 'Skydance (formerly Warner Bros. Discovery)' },
  { years: '2018 — 2022', role: 'Engineering Manager / Staff Engineer', org: 'Delivery Hero' },
  { years: '2016 — 2018', role: 'Software Engineer', org: 'Zalando' },
  { years: '2015 — 2016', role: 'Full Stack Engineer', org: 'Parlio (acquired by Quora)' },
  { years: '2010 — 2015', role: 'Engineer', org: 'HP Enterprise Services & others' },
] as const;
