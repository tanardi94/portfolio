export const site = {
  name: 'Rahardian Dewa Bimantara',
  shortName: 'Rahardian',
  initials: 'RD',
  role: 'Senior Software Engineer | Backend',
  url: 'https://tanardi94.vercel.app',
  email: 'tan.ardi94@gmail.com',
  phone: '+62 896 3743 8184',
  location: 'Surabaya, Indonesia',
  timezone: 'GMT+7',
  availability:
    'Open to all full-time software engineering roles, remote or onsite, including international · freelance welcome',
  availabilityShort: 'Full-time roles worldwide · freelance welcome',
  github: 'https://github.com/tanardi94',
  linkedin: 'https://www.linkedin.com/in/rahardian-dewa-bimantara-563002a8/',
  resume: '/Rahardian_Dewa_Bimantara_Backend.pdf',
  description:
    'Senior Software Engineer with 7+ years in backend services, APIs and AI content tools. Built a game top-up system supporting billions of rupiah in annual GMV.',
};

export const nav = [
  { label: 'Work', href: '/#work' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/#contact' },
];

export type Work = {
  slug: string;
  index: string;
  title: string;
  company: string;
  role: string;
  period: string;
  domain: string;
  outcome: string;
  summary: string;
  intro: string;
  context: string[];
  ownershipTitle: string;
  ownership: string[];
  hardTitle?: string;
  hardBody?: string;
  modules?: { label: string; title: string; body: string }[];
  flow?: { label: string; body: string }[];
  outcomeTitle: string;
  outcomeBody: string;
  stack: string[];
  focus?: string;
  seoTitle: string;
  seoDescription: string;
  dossier: {
    constraint: string;
    decision: string;
  };
};

export const works: Work[] = [
  {
    slug: 'top-up',
    index: '01',
    title: 'Game top-up & vouchers',
    company: 'IDN',
    role: 'Senior Software Engineer',
    period: 'Aug 2022 - Present',
    domain: 'Payments & transaction systems',
    outcome: 'Billions of rupiah in annual GMV',
    summary:
      'Designed, launched and operated an end-to-end, commission-based game top-up and voucher system on streamer pages.',
    intro:
      'A commission-based game top-up and voucher system embedded in streamer pages. I designed, launched and operated it, from system design through production.',
    context: [
      'IDN builds products for streamers and their audiences, including Saweria. The top-up feature lets viewers purchase game top-ups and vouchers directly from streamer pages.',
      'Commissions make the flow more than a checkout. APIs and data models, third-party providers, commission calculations and settlement all have to agree with one another.',
    ],
    ownershipTitle: 'What I owned',
    ownership: [
      'Designed, launched and operated the commission-based game top-up and voucher system on streamer pages.',
      'Designed the APIs and data models the top-up and voucher flow depends on.',
      'Integrated third-party providers that fulfil game top-ups.',
      'Implemented commission calculations and settlement logic.',
      'Owned production operations for the live system.',
    ],
    hardTitle: 'What makes the problem interesting',
    hardBody:
      'Money crosses several boundaries: the streamer page, our APIs, a third-party provider, commission logic and settlement. A small inconsistency at any boundary becomes a real problem for a streamer or a viewer.',
    flow: [
      {
        label: 'Streamer page',
        body: "A viewer starts a top-up or voucher purchase without leaving the streamer's page.",
      },
      {
        label: 'APIs & data',
        body: 'APIs and data models carry the request through the top-up flow.',
      },
      {
        label: 'Provider',
        body: 'A third-party provider fulfils the game top-up.',
      },
      {
        label: 'Commission',
        body: "Commission logic calculates the streamer's share of a completed transaction.",
      },
      {
        label: 'Settlement',
        body: 'Settlement logic closes the loop for completed transactions.',
      },
    ],
    outcomeTitle: 'The outcome',
    outcomeBody:
      'The top-up feature supported billions of Indonesian rupiah in annual gross merchandise value (GMV). That is the kind of scale that depends on a flow working every day, across providers, commissions and settlement.',
    stack: ['Go', 'Python', 'Flask', 'PostgreSQL', 'MySQL', 'AWS SQS'],
    seoTitle: 'Game top-up & vouchers at IDN',
    seoDescription:
      'How I designed, launched and operated a commission-based game top-up and voucher system at IDN, supporting billions of Indonesian rupiah in annual GMV.',
    dossier: {
      constraint:
        "A viewer buys a game top-up without leaving the streamer's page, while a third-party provider, the streamer's commission and settlement all have to agree.",
      decision:
        'Designed, launched and operated the end-to-end, commission-based flow: APIs and data models, third-party provider integration, commission calculations, settlement logic and production operations.',
    },
  },
  {
    slug: 'saweria',
    index: '02',
    title: 'Saweria: donations, APIs & production',
    company: 'IDN',
    role: 'Senior Software Engineer',
    period: 'Aug 2022 - Present',
    domain: 'Streamer monetization & live interaction',
    outcome: 'Four areas of the platform, kept moving',
    summary:
      'Supported Saweria in production while building and maintaining APIs and CMS features, building a virtual-character widget and helping move applications to AWS.',
    intro:
      'Saweria is the streamer monetization platform I worked on at IDN. Its surface spans donations, game top-ups and vouchers, stream overlays and widgets, mini-games and cashouts. My work touched its production donation service, APIs and CMS features, live audience interaction and the move to AWS.',
    context: [
      'Streamers depend on Saweria during live broadcasts, so the donation service is production-critical. Around it, the platform ships APIs, CMS features, overlays and widgets, mini-games, game top-ups and cashouts.',
      "I worked across that surface: supporting the live donation service, building and maintaining APIs and CMS features, building a virtual-character widget for live streams and helping migrate applications to a new stack with AWS services.",
    ],
    ownershipTitle: 'What I worked on',
    ownership: [
      'Built and maintained APIs and CMS features.',
      "Supported Saweria's donation service in production.",
      'Built a virtual-character widget that let viewers contribute to interaction goals through donations during live streams.',
      'Helped migrate applications to a new stack with AWS services.',
    ],
    modules: [
      {
        label: '01 / Production',
        title: 'Saweria donations',
        body: "Supported Saweria's donation service in production. This was hands-on production ownership, not a greenfield rewrite.",
      },
      {
        label: '02 / APIs & CMS',
        title: 'Platform features',
        body: 'Built and maintained APIs and CMS features for the platform.',
      },
      {
        label: '03 / Live interaction',
        title: 'Virtual-character widget',
        body: 'Built a virtual-character widget that let viewers contribute to interaction goals through donations during live streams.',
      },
      {
        label: '04 / Cloud',
        title: 'AWS migration',
        body: 'Helped migrate applications to a new stack with AWS services including S3, CloudFront, EventBridge, Lambda, OpenSearch, SQS, SES and CloudWatch.',
      },
    ],
    outcomeTitle: 'The outcome',
    outcomeBody:
      'APIs and CMS features shipped, the live donation service stayed in production, a virtual-character widget turned donations into live interaction goals, and applications moved to a new stack with AWS services.',
    stack: ['Python', 'Flask', 'FastAPI', 'TypeScript', 'NestJS', 'PostgreSQL', 'MySQL', 'AWS'],
    seoTitle: 'Saweria: donations, APIs & production',
    seoDescription:
      'Production work at IDN and Saweria: donation service support, APIs and CMS features, a virtual-character widget and migration to AWS services.',
    dossier: {
      constraint:
        'A live donation service has to keep running while APIs and CMS features ship and applications move to a new stack.',
      decision:
        "Supported Saweria's donation service in production while building and maintaining APIs and CMS features, building a virtual-character widget and helping migrate applications to AWS services.",
    },
  },
  {
    slug: 'web-publishers',
    index: '03',
    title: 'Web publishers: CMS, community & AI',
    company: 'IDN',
    role: 'Senior Software Engineer',
    period: 'Aug 2022 - Present',
    domain: 'Web publishing, CMS & AI content tools',
    outcome: 'CMS, community, websites & AI content tools',
    summary:
      'Developed CMS, community and website features for IDN Times, Popbela, Popmama and Fortune, and built AI tools for generating and summarizing articles.',
    intro:
      "IDN's web publisher brands include IDN Times, Popbela, Popmama and Fortune. I worked on their CMS, community features and websites, and built the AI tools for generating and summarizing articles.",
    context: [
      "Web publisher brands depend on their CMS to publish content, on community features to keep readers engaged and on their websites to reach audiences. IDN's publishing side includes IDN Times, Popbela, Popmama and Fortune.",
      'I worked across that side of the business: developing CMS, community and website features for those brands, and building AI tools for generating and summarizing articles.',
    ],
    ownershipTitle: 'What I worked on',
    ownership: [
      'Developed CMS features for IDN Times, Popbela, Popmama and Fortune.',
      'Developed community features for the web publisher brands.',
      'Developed website features for the web publisher brands.',
      'Built AI tools for generating and summarizing articles.',
    ],
    modules: [
      {
        label: '01 / CMS',
        title: 'Publishing CMS',
        body: 'Developed CMS features for IDN Times, Popbela, Popmama and Fortune.',
      },
      {
        label: '02 / Community',
        title: 'Community features',
        body: 'Developed community features for the web publisher brands.',
      },
      {
        label: '03 / Websites',
        title: 'Publisher websites',
        body: 'Developed website features for IDN Times, Popbela, Popmama and Fortune.',
      },
      {
        label: '04 / Applied AI',
        title: 'Article generation & summaries',
        body: 'Built AI tools for generating and summarizing articles, bringing AI-powered content features into web publisher workflows.',
      },
    ],
    outcomeTitle: 'The outcome',
    outcomeBody:
      'CMS, community and website features for four web publisher brands (IDN Times, Popbela, Popmama and Fortune), plus AI tools for generating and summarizing articles.',
    stack: [],
    focus: 'CMS · Community · Websites · AI content tools',
    seoTitle: 'Web publishers: CMS, community & AI',
    seoDescription:
      'CMS, community and website features for IDN Times, Popbela, Popmama and Fortune, plus AI tools for generating and summarizing articles.',
    dossier: {
      constraint:
        'Web publisher brands need CMS, community and website features, plus AI tools that can generate and summarize articles.',
      decision:
        'Worked across the publisher side for IDN Times, Popbela, Popmama and Fortune: CMS, community and website features, plus AI tools for generating and summarizing articles.',
    },
  },
  {
    slug: 'jagel',
    index: '04',
    title: 'Payments, chat & real-time connections',
    company: 'Jagel',
    role: 'Senior Software Engineer',
    period: 'Sep 2019 - Jul 2022',
    domain: 'Payments, messaging & real-time features',
    outcome: 'Payments, messaging and calling in one app',
    summary:
      'Integrated payment gateways and built real-time chat, navigation and in-app voice and video calling.',
    intro:
      'Jagel is an app product where I spent three years building features with backend-heavy requirements: payments, messaging, location and calling.',
    context: [
      'Payments, chat, navigation and calling all share the same demand: a backend that responds in real time.',
      'I worked across the customer-facing features and the backend API and CMS behind them.',
    ],
    ownershipTitle: 'What I worked on',
    ownership: [
      'Integrated payment gateways.',
      'Developed real-time chat and navigation features.',
      'Built in-app voice and video calling features.',
      'Contributed to backend API and CMS development.',
    ],
    modules: [
      {
        label: '01 / Payments',
        title: 'Payment gateway integrations',
        body: 'Integrated payment gateways into the app.',
      },
      {
        label: '02 / Messaging & maps',
        title: 'Real-time chat and navigation',
        body: 'Developed real-time chat and navigation features for the app.',
      },
      {
        label: '03 / Calling',
        title: 'In-app voice and video',
        body: 'Built in-app voice and video calling features.',
      },
      {
        label: '04 / Platform',
        title: 'Backend API and CMS',
        body: 'Contributed to backend API and content management system (CMS) development.',
      },
    ],
    outcomeTitle: 'The outcome',
    outcomeBody:
      'Payment, messaging and real-time features shipped in the app: payment gateway integration, real-time chat and navigation, and in-app voice and video calling, with backend API and CMS development behind them.',
    stack: ['PHP', 'Laravel', 'JavaScript', 'Express.js', 'MySQL'],
    seoTitle: 'Jagel: payments, chat & real-time calls',
    seoDescription:
      'Senior Software Engineer at Jagel (2019-2022): payment gateway integrations, real-time chat and navigation, in-app voice and video calling, API and CMS work.',
    dossier: {
      constraint:
        'Payments, chat, navigation and calling all need a backend that answers in real time.',
      decision:
        'Integrated payment gateways and developed real-time chat, navigation and in-app voice and video calling, with backend API and CMS development.',
    },
  },
];

export type WorkGroup = {
  company: string;
  role: string;
  period: string;
  location: string;
  works: Work[];
};

// A role can hold more than one case file. Grouping makes it explicit that the
// IDN files belong to one job, not two separate engagements.
export const workGroups: WorkGroup[] = [
  {
    company: 'IDN',
    role: 'Senior Software Engineer',
    period: 'Aug 2022 - Present',
    location: 'Indonesia',
    works: works.filter((work) => work.company === 'IDN'),
  },
  {
    company: 'Jagel',
    role: 'Senior Software Engineer',
    period: 'Sep 2019 - Jul 2022',
    location: 'Indonesia',
    works: works.filter((work) => work.company === 'Jagel'),
  },
];

export const capabilities = [
  {
    index: '01',
    title: 'Transaction systems',
    body: 'Game top-ups, vouchers, commission calculations and settlement logic. Flows where the numbers have to agree.',
  },
  {
    index: '02',
    title: 'APIs & data models',
    body: 'Backend services and the APIs and data models product features sit on, from streamer pages and publisher websites to CMS tools.',
  },
  {
    index: '03',
    title: 'Applied AI & automation',
    body: 'AI-powered content features: tools for generating and summarizing articles, plus AI-assisted workflows that automate day-to-day software engineering.',
  },
  {
    index: '04',
    title: 'Production ownership & cloud',
    body: "Running live services such as Saweria's donation service in production, integrating providers and helping migrate applications to AWS services.",
  },
];

export const stackGroups = [
  {
    label: 'Backend & APIs',
    items: [
      'Python',
      'Flask',
      'FastAPI',
      'Go',
      'PHP',
      'Laravel',
      'JavaScript',
      'Express.js',
      'TypeScript',
      'NestJS',
    ],
  },
  {
    label: 'Databases',
    items: ['PostgreSQL', 'MySQL'],
  },
  {
    label: 'Cloud',
    items: [
      'AWS S3',
      'CloudFront',
      'EventBridge',
      'Lambda',
      'OpenSearch',
      'SQS',
      'SES',
      'CloudWatch',
    ],
  },
  {
    label: 'Engineering',
    items: [
      'API development',
      'Payment and provider integrations',
      'Commission and settlement workflows',
      'CMS',
      'Real-time features',
    ],
  },
  {
    label: 'Applied AI & automation',
    items: [
      'AI-powered content features (article generation & summarization)',
      'AI-assisted workflows for day-to-day software engineering',
    ],
  },
];

type ExperienceFile = { slug: string; label: string };

export type Experience = {
  company: string;
  role: string;
  location: string;
  period: string;
  note?: string;
  files?: ExperienceFile[];
  bullets: string[];
};

export const experience: Experience[] = [
  {
    company: 'IDN',
    role: 'Senior Software Engineer',
    location: 'Indonesia',
    period: 'Aug 2022 - Present',
    files: [
      { slug: 'top-up', label: 'Game top-up & vouchers' },
      { slug: 'saweria', label: 'Saweria: donations, APIs & production' },
      { slug: 'web-publishers', label: 'Web publishers: CMS, community & AI' },
    ],
    bullets: [
      'Designed, launched and operated a game top-up and voucher system on streamer pages. The top-up feature supported billions of Indonesian rupiah in annual gross merchandise value (GMV).',
      'Designed APIs and data models, integrated third-party providers and implemented commission calculations and settlement logic.',
      "Built and maintained APIs and CMS features, supported Saweria's donation service in production and helped migrate applications to a new stack with AWS services.",
      'Developed CMS, community and website features for web publisher brands IDN Times, Popbela, Popmama and Fortune.',
      'Built a virtual character widget that let viewers contribute to interaction goals through donations during live streams.',
      'Developed AI tools for generating and summarizing articles for web publisher content.',
    ],
  },
  {
    company: 'Apple Developer Academy @ UC',
    role: 'iOS Engineer, Academy Projects',
    location: 'Indonesia',
    period: 'Mar 2023 - Dec 2023',
    note: 'Academy programme, alongside IDN',
    bullets: [
      'Developed iOS apps for instant travel planning, augmented reality item counting, smart mushroom farming, and tax and salary adjustments.',
    ],
  },
  {
    company: 'Jagel',
    role: 'Senior Software Engineer',
    location: 'Indonesia',
    period: 'Sep 2019 - Jul 2022',
    bullets: [
      'Integrated payment gateways and developed real-time chat, navigation and in-app voice and video calling features.',
      'Contributed to backend API and content management system (CMS) development.',
    ],
  },
];

// Earlier roles are listed compactly so every row carries equal weight without
// filling them with details that are not on the CV.
export const earlierExperience = [
  {
    company: 'iFoundries',
    role: 'Software Engineer',
    location: 'Singapore',
    period: 'Jan 2019 - Jul 2019',
  },
  {
    company: 'Samator Group',
    role: 'Data Analyst',
    location: 'Indonesia',
    period: 'Apr 2017 - Dec 2018',
  },
];

export const selectedProjects = [
  {
    name: 'Mavies Gift',
    period: 'Jan 2024 - Present',
    description: 'Self-service digital invitation platform for weddings and other important events.',
  },
  {
    name: 'United Jeans',
    period: 'May 2020 - Aug 2020',
    description: 'E-commerce website for a jeans and denim online shop.',
  },
  {
    name: 'Voca Beauty Store',
    period: 'Jan 2020 - Mar 2020',
    description: 'Company profile website for a beauty product brand.',
  },
];

export const certifications = [
  'Back End Development and APIs | freeCodeCamp',
  'Data Analyst with Python | DataCamp',
  'Data Scientist with Python | DataCamp',
];

export const education = {
  school: 'Institut Teknologi Sepuluh Nopember',
  degree: "Bachelor's Degree",
  period: '2012 - 2017',
};

export function getWork(slug: string) {
  return works.find((work) => work.slug === slug);
}

export function getNextWork(slug: string) {
  const index = works.findIndex((work) => work.slug === slug);
  return works[(index + 1) % works.length];
}
