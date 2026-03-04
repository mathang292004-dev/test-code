import type { StaticImageData } from 'next/image';

import TeamMember3 from '@/assets/images/TeamMember3.webp';
import TeamMember5 from '@/assets/images/TeamMember5.webp';
import TeamMember6 from '@/assets/images/TeamMember6.webp';
import Faculty1 from '@/assets/quickFacts/images/faculty-1.webp';
import Faculty2 from '@/assets/quickFacts/images/faculty-2.webp';
import Faculty3 from '@/assets/quickFacts/images/faculty-3.webp';
import Faculty4 from '@/assets/quickFacts/images/faculty-4.webp';
import Faculty5 from '@/assets/quickFacts/images/faculty-5.webp';
import facultyAdvisory1 from '@/assets/quickFacts/images/facultyAdvisor-1.webp';
import facultyAdvisory2 from '@/assets/quickFacts/images/facultyAdvisor-2.webp';
import facultyAdvisory3 from '@/assets/quickFacts/images/facultyAdvisory-3.webp';
import facultyAdvisory4 from '@/assets/quickFacts/images/facultyAdvisory-4.svg';
import facultyAdvisory5 from '@/assets/quickFacts/images/facultyAdvisory-5.svg';

import type {
  IFoundation,
  IStatsCardData,
  IAiSupportData,
  ITeamMember,
  IFacultyMember,
} from './interfaces';
import type { HeroSectionProps, SectionHeaderProps } from '@/interfaces';

export type { IFoundation, IStatsCardData, IAiSupportData, ITeamMember, IFacultyMember };

export const QUICK_FACTS_HERO_DATA: Omit<HeroSectionProps, 'onButtonClick'> = {
  title: 'Course Quick Facts',
  highlightText: 'Quick Facts',
  subtitle:
    'An adaptable learning experience designed to integrate seamlessly into any course.',
  buttonText: 'Book a Demo',
};

export const FLEXIBILITY_SECTION_DATA: Omit<SectionHeaderProps, 'className'> = {
  title: {
    title: 'Built for Flexibility',
    highlightText: 'Flexibility',
  },
  description:
    'Designed with a modular, flexible framework that adapts to a wide range of course structures and learning needs.',
};

export const STATUS_CARD_DATA: IStatsCardData[] = [
  {
    id: 1,
    title: 'Global Learners',
    value: '40,000+',
    yearPeriod: 'since 2020',
    subtitle: 'Across Institutions',
  },
  {
    id: 2,
    title: 'Institutions',
    value: '70+',
    yearPeriod: 'in 2024-25',
    subtitle: '4-Year, 2-Year, Public, Private',
  },
  {
    id: 3,
    title: 'Modules/Lessons',
    value: '04/16+',
    subtitle: 'Fully Modular and Customizable',
  },
  {
    id: 4,
    title: 'Hours to Complete',
    value: '10-12',
    subtitle: 'Self-Paced and Adaptive',
  },
];

export const DEFAULT_FOUNDATIONS: IFoundation[] = [
  {
    id: 1,
    text: 'Explaining ideas clearly using strong, fact-based reasons.',
  },
  {
    id: 2,
    text: 'Making logical inferences based on available evidence.',
  },
  {
    id: 3,
    text: 'Raising clear and relevant objections.',
  },
  {
    id: 4,
    text: 'Recognizing hidden assumptions in arguments.',
  },
  {
    id: 5,
    text: 'Practicing fair and charitable reading and listening.',
  },
];

export const LEARNING_TECHNOLOGY_SECTION_DATA: Omit<SectionHeaderProps, 'className'> = {
  title: {
    title: 'Innovative Learning Technology',
    highlightText: 'Innovative',
  },
  description:
    'We build technology that teaches, not replaces thinking. Our team of (human) experts is just a click away.',
};

export const SUPPORT_CARDS_DATA: IAiSupportData[] = [
  {
    id: 1,
    title: 'AI-Powered Support',
    subtitle: '(Launching early 2026)',
    icon: 'AiIcon1',
    features: [
      'An AI metacognitive tutor that prompts students to reflect on their own thought processes for more hands-on, scaffolded learning.',
      'Responds to student questions in real-time for quick pedagogical intervention.',
      'Guides students through challenging material and explains concepts in different ways.',
    ],
  },
  {
    id: 2,
    title: 'Human-Led Support',
    subtitle: '',
    icon: 'AiIcon2',
    features: [
      'Real-time help from our expert Thinker Team.',
      'Student support with problems, concepts, and motivation.',
      'Faculty support with implementation models, logistics, and extra instructional resources.',
      'We aim to give students responses that are friendly, fast, and research-informed.',
    ],
  },
];

export const MASTERY_LEARNING_SECTION_DATA: Omit<SectionHeaderProps, 'className'> = {
  title: {
    title: 'Mastery Learning Model',
    highlightText: 'Mastery',
  },
  description:
    'Our custom-built platform ensures every student gets as much and only as much practice as they need to master the habits taught in the course.',
};

export const MASTERY_LEARNING_ITEMS: IFoundation[] = [
  {
    id: 1,
    text: 'Interactive videos designed for active learning',
  },
  {
    id: 2,
    text: 'Scaffolded exercises for progressive skill development',
  },
  {
    id: 3,
    text: 'Automated grading and real-time feedback',
  },
  {
    id: 4,
    text: 'Coaching prompts designed to support skill development',
  },
  {
    id: 5,
    text: 'Self-paced pathways designed for individual learning needs',
  },
];

export const THINKER_TEAM_SECTION_DATA: Omit<SectionHeaderProps, 'className'> = {
  title: {
    title: 'Your Thinker Team',
    highlightText: 'Thinker',
  },
  description: 'Real humans, Real expertise',
};

export const FACULTY_ADVISORY_SECTION_DATA: Omit<SectionHeaderProps, 'className'> = {
  title: {
    title: 'Faculty Advisory Committee',
    highlightText: 'Faculty',
  },
  description: 'Our programs are guided by expert educators from leading universities.',
};

export const FACULTY_ADVISORY_MEMBERS: IFacultyMember[] = [
  {
    id: 1,
    name: 'Professor Gary Comstock',
    field: 'Philosophy',
    university: 'North Carolina State University',
    image: Faculty1,
  },
  {
    id: 2,
    name: 'Professor Justin Christy',
    field: 'Philosophy',
    university: 'University of Notre Dame',
    image: Faculty2,
  },
  {
    id: 3,
    name: 'Professor Carlos Goller',
    field: 'Biological Sciences',
    university: 'North Carolina State University',
    image: Faculty3,
  },
  {
    id: 4,
    name: 'Professor JL Vertin',
    field: 'Mathematics & Data Analytics',
    university: 'Doane University',
    image: Faculty4,
  },
  {
    id: 5,
    name: 'Professor Dona Warren',
    field: 'Philosophy',
    university: 'University of Wisconsin, Stevens Point',
    image: Faculty5,
  },
];

export const QUICK_FACTS_CTA_BANNER_DATA = {
  title: 'Learn More At A Demo',
  description:
    'Want to learn more about the program? Book a 30-minute demonstration with a team member on your own schedule. All demonstrations include extra time at the end for Q&A.',
  buttonText: 'Book a Demo Now',
};

export interface IFacultyCarouselItem {
  id: number;
  name: string;
  /** Full-size photo shown in the detail/expanded view */
  mainImage: string | StaticImageData;
  /** Thumbnail photo shown in the carousel strip */
  image: string | StaticImageData;
  role: string;
  education: string;
  bio: string;
}

export const FACULTY_MEMBERS: IFacultyCarouselItem[] = [
  {
    id: 1,
    name: 'Professor Gary Comstock',
    mainImage: TeamMember5,
    image: facultyAdvisory1,
    role: 'Professor of Philosophy',
    education: 'Ph.D. Philosophy, University of Chicago',
    bio: 'Professor Gary Comstock is a distinguished philosopher specializing in ethics and critical thinking. With over 20 years of teaching experience at North Carolina State University, he has developed innovative approaches to teaching argument analysis and logical reasoning. His research focuses on applied ethics and the philosophical foundations of critical thinking education.',
  },
  {
    id: 2,
    name: 'Professor Justin Christy',
    mainImage: TeamMember3,
    image: facultyAdvisory2,
    role: 'Associate Professor of Philosophy',
    education: 'Ph.D. Philosophy, University of Notre Dame',
    bio: 'Professor Justin Christy brings expertise in argumentation theory and epistemology to the Think Argument team. His teaching philosophy emphasizes active learning and collaborative inquiry. At the University of Notre Dame, he has pioneered new methods for teaching critical reasoning skills to undergraduate students across diverse disciplines.',
  },
  {
    id: 3,
    name: 'Kayla Heideman',
    mainImage: facultyAdvisory3,
    image: facultyAdvisory3,
    role: 'Senior Partnerships Coordinator',
    education: 'B.A. Psychology, Wheaton (MA)',
    bio: 'Kayla Heideman is the Senior Partnerships Coordinator at ThinkerAnalytix. She graduated from Wheaton College (Massachusetts) in 2024 with a B.A. in Psychology and a specialization in Social Research. During her time at Wheaton, she served as a Teaching Assistant in the Psychology Department, worked as a Peer Writing Tutor and pursued multiple internships to build a strong foundation in research, education and outreach.',
  },
  {
    id: 4,
    name: 'Professor JL Vertin',
    mainImage: facultyAdvisory4,
    image: facultyAdvisory4,
    role: 'Professor of Mathematics & Data Analytics',
    education: 'Ph.D. Mathematics Education, University of Iowa',
    bio: 'Professor JL Vertin specializes in quantitative reasoning and data literacy. At Doane University, they have developed innovative curricula that combine mathematical thinking with argument analysis. Their research explores how students develop logical reasoning skills through mathematical problem-solving and data interpretation.',
  },
  {
    id: 5,
    name: 'Professor Dona Warren',
    mainImage: TeamMember6,
    image: facultyAdvisory5,
    role: 'Professor of Philosophy',
    education: 'Ph.D. Philosophy, University of Wisconsin-Madison',
    bio: 'Professor Dona Warren is an expert in logic, critical thinking, and the history of philosophy. With extensive experience at the University of Wisconsin, Stevens Point, she has championed accessible and engaging approaches to teaching argument analysis. Her scholarship focuses on making philosophical reasoning tools available to students across all disciplines.',
  },
];
