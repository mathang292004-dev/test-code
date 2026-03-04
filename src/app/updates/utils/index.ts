import type { StaticImageData } from 'next/image';

// --- Page-specific data types ---

export type UpdateCategory = 'all' | 'news' | 'podcasts' | 'events' | 'articles';

export interface FilterTab {
  id: UpdateCategory;
  label: string;
}

export interface UpdateCardData {
  id: string;
  category: Exclude<UpdateCategory, 'all'>;
  image: string | StaticImageData;
  author: string;
  date: string;
  title: string;
  description: string;
  linkText: string;
  linkHref?: string;
}

export interface BannerData {
  title: string;
  description: string;
  buttonText: string;
  backgroundImage?: string | StaticImageData;
}

const PLACEHOLDER_IMAGE = '/images/updates/placeholder.png';

export const FILTER_TABS: FilterTab[] = [
  { id: 'all', label: 'All' },
  { id: 'news', label: 'News' },
  { id: 'podcasts', label: 'Podcasts' },
  { id: 'events', label: 'Events' },
];

export const UPDATES_DATA: UpdateCardData[] = [
  {
    id: '1',
    category: 'news',
    image: PLACEHOLDER_IMAGE,
    author: 'Priten Soundar-Shah',
    date: 'July 2025',
    title: 'AI Capital Project Launched',
    description:
      'A new research initiative exploring the intersection of generative AI and human pedagogical capital in modern classrooms.',
    linkText: 'Read More',
    linkHref: '/updates/ai-capital-project',
  },
  {
    id: '2',
    category: 'podcasts',
    image: PLACEHOLDER_IMAGE,
    author: 'Aidan Kestigian',
    date: 'December 2025',
    title: 'How Students Can Transform Arguments Into Understanding',
    description:
      'Thoughtful debate matters in a polarized world. Aidan Kestigian shows how argument mapping helps students discuss complex issues neutrally and counter misinformation constructively.',
    linkText: 'Listen Now',
    linkHref: '/updates/transform-arguments',
  },
  {
    id: '3',
    category: 'podcasts',
    image: PLACEHOLDER_IMAGE,
    author: 'Priten Soundar-Shah',
    date: 'December 2025',
    title: "AI's Transformative Role in STEM",
    description:
      'As AI continues to reshape the landscape of teaching and learning, its impact on STEM education brings both opportunities and challenges for educators.',
    linkText: 'Listen Now',
    linkHref: '/updates/ai-stem',
  },
  {
    id: '4',
    category: 'podcasts',
    image: PLACEHOLDER_IMAGE,
    author: 'Priten Soundar-Shah',
    date: 'December 2025',
    title: 'From Argument to Understanding',
    description:
      'Thoughtful debate matters in a polarized world. Aidan Kestigian shows how argument mapping helps students discuss complex issues neutrally and counter misinformation constructively.',
    linkText: 'Listen Now',
    linkHref: '/updates/argument-understanding',
  },
  {
    id: '5',
    category: 'events',
    image: PLACEHOLDER_IMAGE,
    author: 'Aidan Kestigian',
    date: 'July 2025',
    title: 'Our Evolution from pedagog.ai to Pedagogy Futures',
    description:
      'We are excited to announce that Pedagog.ai is now PedagogyFutures. This rebrand represents more than just a name change.',
    linkText: 'Read More',
    linkHref: '/updates/evolution',
  },
  {
    id: '6',
    category: 'news',
    image: PLACEHOLDER_IMAGE,
    author: 'Jeff Hahn',
    date: 'July 2025',
    title: 'Using AI with Student Projects',
    description:
      'ChatGPT and similar generative AI chatbots can greatly help with student projects, offering a multifaceted approach to enhancing learning experiences and project outcomes.',
    linkText: 'Read More',
    linkHref: '/updates/ai-student-projects',
  },
  {
    id: '7',
    category: 'articles',
    image: PLACEHOLDER_IMAGE,
    author: 'Priten Soundar-Shah',
    date: 'June 2025',
    title: 'Largest TA Faculty Institute',
    description:
      'Celebrating record-breaking attendance at our annual professional development workshop for teaching assistants and faculty.',
    linkText: 'Learn More',
    linkHref: '/updates/ta-faculty-institute',
  },
  {
    id: '8',
    category: 'podcasts',
    image: PLACEHOLDER_IMAGE,
    author: 'Priten Soundar-Shah',
    date: 'December 2025',
    title: 'Understanding the Implications of AI Bias in Education',
    description:
      'Thoughtful debate matters in a polarized world. Aidan Kestigian shows how argument mapping helps students discuss complex issues neutrally and counter misinformation constructively.',
    linkText: 'Listen Now',
    linkHref: '/updates/ai-bias',
  },
  {
    id: '9',
    category: 'events',
    image: PLACEHOLDER_IMAGE,
    author: 'Nina Bamberg',
    date: 'December 2025',
    title: 'Webinar Insights: Embracing a Bottom-Up Approach to AI',
    description:
      'In a recent webinar with guest speaker education policy consultant Jane Hatterer, we discussed the critical role that student and educator voices play in developing effective AI policies for schools and districts.',
    linkText: 'Read More',
    linkHref: '/updates/webinar-ai',
  },
  {
    id: '10',
    category: 'news',
    image: PLACEHOLDER_IMAGE,
    author: 'Priten Soundar-Shah',
    date: 'July 2025',
    title: 'AI Capital Project Launched',
    description:
      'A new research initiative exploring the intersection of generative AI and human pedagogical capital in modern classrooms.',
    linkText: 'Read More',
    linkHref: '/updates/ai-capital-project',
  },
  {
    id: '11',
    category: 'podcasts',
    image: PLACEHOLDER_IMAGE,
    author: 'Aidan Kestigian',
    date: 'December 2025',
    title: 'How Students Can Transform Arguments Into Understanding',
    description:
      'Thoughtful debate matters in a polarized world. Aidan Kestigian shows how argument mapping helps students discuss complex issues neutrally and counter misinformation constructively.',
    linkText: 'Listen Now',
    linkHref: '/updates/transform-arguments',
  },
  {
    id: '12',
    category: 'podcasts',
    image: PLACEHOLDER_IMAGE,
    author: 'Priten Soundar-Shah',
    date: 'December 2025',
    title: "AI's Transformative Role in STEM",
    description:
      'As AI continues to reshape the landscape of teaching and learning, its impact on STEM education brings both opportunities and challenges for educators.',
    linkText: 'Listen Now',
    linkHref: '/updates/ai-stem',
  },
  {
    id: '13',
    category: 'podcasts',
    image: PLACEHOLDER_IMAGE,
    author: 'Priten Soundar-Shah',
    date: 'December 2025',
    title: 'From Argument to Understanding',
    description:
      'Thoughtful debate matters in a polarized world. Aidan Kestigian shows how argument mapping helps students discuss complex issues neutrally and counter misinformation constructively.',
    linkText: 'Listen Now',
    linkHref: '/updates/argument-understanding',
  },
  {
    id: '14',
    category: 'events',
    image: PLACEHOLDER_IMAGE,
    author: 'Aidan Kestigian',
    date: 'July 2025',
    title: 'Our Evolution from pedagog.ai to Pedagogy Futures',
    description:
      'We are excited to announce that Pedagog.ai is now PedagogyFutures. This rebrand represents more than just a name change.',
    linkText: 'Read More',
    linkHref: '/updates/evolution',
  },
  {
    id: '15',
    category: 'news',
    image: PLACEHOLDER_IMAGE,
    author: 'Jeff Hahn',
    date: 'July 2025',
    title: 'Using AI with Student Projects',
    description:
      'ChatGPT and similar generative AI chatbots can greatly help with student projects, offering a multifaceted approach to enhancing learning experiences and project outcomes.',
    linkText: 'Read More',
    linkHref: '/updates/ai-student-projects',
  },
  {
    id: '16',
    category: 'articles',
    image: PLACEHOLDER_IMAGE,
    author: 'Priten Soundar-Shah',
    date: 'June 2025',
    title: 'Largest TA Faculty Institute',
    description:
      'Celebrating record-breaking attendance at our annual professional development workshop for teaching assistants and faculty.',
    linkText: 'Learn More',
    linkHref: '/updates/ta-faculty-institute',
  },
  {
    id: '17',
    category: 'podcasts',
    image: PLACEHOLDER_IMAGE,
    author: 'Priten Soundar-Shah',
    date: 'December 2025',
    title: 'Understanding the Implications of AI Bias in Education',
    description:
      'Thoughtful debate matters in a polarized world. Aidan Kestigian shows how argument mapping helps students discuss complex issues neutrally and counter misinformation constructively.',
    linkText: 'Listen Now',
    linkHref: '/updates/ai-bias',
  },
  {
    id: '18',
    category: 'events',
    image: PLACEHOLDER_IMAGE,
    author: 'Nina Bamberg',
    date: 'December 2025',
    title: 'Webinar Insights: Embracing a Bottom-Up Approach to AI',
    description:
      'In a recent webinar with guest speaker education policy consultant Jane Hatterer, we discussed the critical role that student and educator voices play in developing effective AI policies for schools and districts.',
    linkText: 'Read More',
    linkHref: '/updates/webinar-ai',
  },
];

export const UPDATES_HERO_DATA = {
  title: 'Latest Updates',
  highlightText: 'Updates',
  subtitle: 'Learning, Growth, and Impact',
};

export const UPDATES_CTA_DATA: BannerData = {
  title: 'Learn More At a Demo',
  description:
    'Want to learn more about the program? Book a 20 minute demonstration with a team member on your own schedule. All demonstrations include extra time at the end for Q&A.',
  buttonText: 'Book a Demo Now',
};

/**
 * Category label mapping for display
 */
export const CATEGORY_LABELS: Record<Exclude<UpdateCategory, 'all'>, string> = {
  news: 'News',
  podcasts: 'Podcasts',
  events: 'Events',
  articles: 'Articles',
} as const;

/**
 * Pagination settings for updates
 */
export const UPDATES_PAGINATION = {
  ITEMS_PER_PAGE: 9,
} as const;
