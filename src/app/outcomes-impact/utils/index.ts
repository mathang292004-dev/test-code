import type { StaticImageData } from 'next/image';

import chart1Image from '@/assets/icons/Charts1.svg';
import chart2Image from '@/assets/icons/Charts2.svg';
import FairInterpretationImg from '@/assets/images/FairInterpretation.webp';
import GoodArgumentsImg from '@/assets/images/GoodArguments.webp';
import testimonialImage from '@/assets/images/testimonial.webp';

import type { SectionTitle } from '@/interfaces';

// --- Page-specific data types ---

export interface SectionCard {
  id: string;
  title: string;
  description: string;
}

export interface ThinkArgumentsSectionData {
  description: string;
  cards: SectionCard[];
}

export interface OutcomesImpactHeroData {
  title: string;
  highlightText: string;
  subtitle: string;
  buttonText: string;
}

export interface EffectSizeItem {
  id: string;
  text: string;
}

export interface StudyCardData {
  id: string;
  university: string;
  badge: string;
  statValue: string;
  statLabel: string;
  paragraphs: string[];
  statisticalNote?: string;
  effectSizesTitle?: string;
  effectSizes?: EffectSizeItem[];
  chart: StaticImageData;
  chartPosition: 'left' | 'right';
}

export interface ImpactSectionData {
  title: SectionTitle;
  description: string;
  studies: StudyCardData[];
}

export type SkillsTabId = 'analysis' | 'assumptions';

export interface SkillsTab {
  id: SkillsTabId;
  label: string;
  icon: string;
}

export interface SkillsListItem {
  id: string;
  text: string;
}

export interface SkillsCard {
  title: string;
  items: SkillsListItem[];
}

export interface SkillsTabContent {
  cards: SkillsCard[];
}

export interface SkillsApplicationSectionData {
  title: SectionTitle;
  description: string;
  tabs: SkillsTab[];
  content: Record<SkillsTabId, SkillsTabContent>;
}

export interface Testimonial {
  id: string;
  quote: string;
  rating: number;
}

export interface TestimonialSectionData {
  title: string;
  titleLine2?: string;
  image: string | StaticImageData;
  testimonials: Testimonial[];
}

export const HERO_SECTION: OutcomesImpactHeroData = {
  title: 'Enable Careful, Clear And Critical Thinking',
  highlightText: 'Enable',
  subtitle:
    'The foundational thinking skills students need for academic success and productive disagreement.',
  buttonText: 'Book a Demo',
};

export const THINK_ARGUMENTS_SECTION_TITLE = {
  title: 'is the Thinker Course?',
  highlightText: 'What',
};

export const THINK_ARGUMENTS_SECTION: ThinkArgumentsSectionData = {
  description:
    'A research-backed, custom-designed course that teaches the habits of mind behind strong critical thinking. Students develop these habits through focused practice, immediate feedback, and a visual approach to understanding arguments.',

  cards: [
    {
      id: 'scalable-impact',
      title: 'Scalable Impact',
      description:
        'Faculty report measurable learning gains, stronger classroom discourse cultures, and return to the course year after year (93% retention rate).',
    },
    {
      id: 'habits-through-practice',
      title: 'Habits Build Through Practice',
      description:
        'Shared reasoning and discourse habits develop through repeated, focused practice in a purpose-built environment which is productive and that supports sustained engagement and clear communication.',
    },
    {
      id: 'low-instructor-touch',
      title: 'Low Instructor Touch',
      description:
        'Assign the course with no additional instruction or grading. All explanations, examples, assessments, and feedback are built in, with seamless LMS integration.',
    },
    {
      id: 'tailored-student',
      title: 'Tailored to Each Student',
      description:
        'Students practice as much as they individually need to reach proficiency. The platform adapts to what each student has already achieved.',
    },
    {
      id: 'faculty-designed',
      title: 'Faculty-Designed',
      description:
        'Developed and refined with faculty who have taught critical thinking using innovative, research-backed methods for decades.',
    },
  ],
};

export const HABITS_SECTION = {
  title: {
    title: 'The Habits We Teach',
    highlightText: 'Habits',
  },
  description:
    'Building the habits of mind that help students listen deeply, think clearly, and engage respectfully with others.',
  cards: [
    {
      id: 'good-argumentation',
      imageSrc: GoodArgumentsImg,
      imageAlt: 'Good Argument diagram showing Assumption, Reason, and Claim',
      title: 'Strong Reasoning',
      description:
        'The habits of mind needed to understand and evaluate arguments for strength and truth.',
    },
    {
      id: 'systematic-empathy',
      imageSrc: FairInterpretationImg,
      imageAlt: 'Fair Interpretation illustration with two people communicating',
      title: 'Fair Interpretation',
      description:
        'The habits of mind needed to make disagreement constructive rather than combative.',
    },
  ],
};

export const IMPACT_SECTION: ImpactSectionData = {
  title: {
    title: 'Impact on Student Learning',
    highlightText: 'Impact',
  },
  description:
    'Independent studies show that The Course has significant, measurable effects on student learning and classroom culture. Students become “more charitable, more fair-minded, better at evaluating not only the positions of others but their own positions as well.”',
  studies: [
    {
      id: 'ncsu',
      university: 'North Carolina State University',
      badge: 'Controlled Trial',
      statValue: '+22%',
      statLabel: 'vs Control',
      paragraphs: [
        'A longitudinal study at NCSU reports that students who completed The Thinker Course improved critical thinking scores by nearly 10%—almost a full letter grade—compared to controls.',
        'Students who completed both The Thinker Course and an in-person critical thinking course improved by 22%, a more than two-letter-grade advantage.',
      ],
      statisticalNote: '[F(4,612) = 11.2, p < .001, η² = .068]',
      chart: chart1Image,
      chartPosition: 'right',
    },
    {
      id: 'notre-dame',
      university: 'University of Notre Dame',
      badge: 'Multiple Cohorts',
      statValue: '2.5x',
      statLabel: 'Effect Size',
      paragraphs: [
        'Large lecture-style courses at Notre Dame show similar results. Both Section 1 (t(142) = 7.314, p < .0001) and Section 2 (t(135) = 9.676, p < .0001) showed significant gains from pre- to post-test.',
        "Instructors and TAs also observed substantial improvements in student's ability to articulate and defend their positions, both in writing and discussion.",
      ],
      effectSizesTitle: 'Effect sizes were moderate to large:',
      effectSizes: [
        { id: 'section-1', text: 'Section 20111-01: d = 0.62 (95% CI: 0.39, 0.86)' },
        { id: 'section-2', text: 'Section 10111-02: d = 0.85 (95% CI: 0.60, 1.10)' },
      ],
      chart: chart2Image,
      chartPosition: 'left',
    },
  ],
};

export const SKILLS_APPLICATION_SECTION: SkillsApplicationSectionData = {
  title: {
    title: 'Outcomes by Module',
    highlightText: 'Outcomes',
  },
  description:
    'The Thinker Course is modularized to fit a variety of college courses and programs. See how students plan to apply what they learned from our core modules Analysis and Assumptions.',
  tabs: [
    { id: 'analysis', label: 'Analysis', icon: 'analysis-icon' },
    { id: 'assumptions', label: 'Assumptions', icon: 'assumptions-icon' },
  ],
  content: {
    analysis: {
      cards: [
        {
          title: 'Students who took Analysis saw clear applications of the module to',
          items: [
            { id: 'a1', text: 'Daily disagreements and conversations' },
            { id: 'a2', text: 'Debates with peers, friends, and colleagues' },
            { id: 'a3', text: 'Navigating opinions on college campuses' },
            { id: 'a4', text: 'Professional arguments and project defenses' },
            { id: 'a5', text: 'Media literacy and evaluating online information' },
          ],
        },
        {
          title:
            'Students report that they plan to apply what they learned in Analysis to',
          items: [
            { id: 'a6', text: 'Essay writing and argumentative papers' },
            { id: 'a7', text: 'Analyzing readings and literature' },
            { id: 'a8', text: 'LSAT preparation' },
            { id: 'a9', text: 'Professional communication' },
            { id: 'a10', text: 'Philosophy coursework' },
          ],
        },
      ],
    },
    assumptions: {
      cards: [
        {
          title:
            'Students who took ASSUMPTIONS put a strong emphasis on applying skills to',
          items: [
            { id: 'b1', text: 'Identifying hidden premises in arguments' },
            { id: 'b2', text: 'Uncovering biases in discussions' },
            { id: 'b3', text: 'Improving quality of disagreements' },
            { id: 'b4', text: 'Understanding different perspectives' },
            { id: 'b5', text: 'Critical evaluation of news and media' },
          ],
        },
        {
          title:
            'Students report that they plan to apply what they learned in ASSUMPTIONS to',
          items: [
            { id: 'b6', text: 'Research and thesis development' },
            { id: 'b7', text: 'Debate and public speaking' },
            { id: 'b8', text: 'Legal and policy analysis' },
            { id: 'b9', text: 'Academic writing and papers' },
            { id: 'b10', text: 'Personal decision making' },
          ],
        },
      ],
    },
  },
};

export const CTA_SECTION = {
  title: 'Learn More At a Demo',
  description:
    'Want to learn more about the program? Book a 20 minute demonstration with a team member on your own schedule. All demonstrations include extra time at the end for Q&A.',
  buttonText: 'Book a Demo Now',
} as const;

export const NONPROFIT_MISSION_SECTION = {
  title: 'Our Nonprofit Mission',
  description:
    'To teach the habits of mind needed for courageous critical thinking and productive disagreement at scale.',
} as const;

export interface ToolItem {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
}

export interface ToolsWeUseSectionProps {
  className?: string;
}

export const toolsWeUseData = {
  title: {
    title: 'The Tools We Use',
    highlightText: 'Tools',
  },
  description:
    'Repeated practice with our tools makes strong reasoning and fair interpretation habitual.',
  tools: [
    {
      id: 'argument-mapping',
      number: '01',
      title: 'Argument Mapping',
      description:
        'A research-backed process to make reasoning visual and expose hidden assumptions.',
      image: 'tool-card-1',
    },
    {
      id: 'systematic-empathy',
      number: '02',
      title: 'Systematic Empathy',
      description:
        'A step-by-step method to engage an opposing viewpoint with precision and in context.',
      image: 'tool-card-2',
    },
  ] as ToolItem[],
};

export const TESTIMONIAL_SECTION: TestimonialSectionData = {
  title: 'What Our',
  titleLine2: 'Students Say',
  image: testimonialImage,
  testimonials: [
    {
      id: '1',
      quote:
        '"I feel like I switched from being a passive listener to an active one because this course was like a cool toolkit to deconstructing arguments and putting my own thoughts into it."',
      rating: 5,
    },
    {
      id: '2',
      quote:
        '"This course helped me understand how to break down complex arguments and evaluate them more critically. I use these skills every day now."',
      rating: 5,
    },
    {
      id: '3',
      quote:
        '"The visual approach to understanding arguments was a game-changer for me. I finally feel confident in discussions and debates."',
      rating: 4,
    },
    {
      id: '4',
      quote:
        '"Before this course, I would just accept arguments at face value. Now I can identify assumptions and evaluate evidence properly."',
      rating: 3,
    },
    {
      id: '5',
      quote:
        '"The immediate feedback helped me learn from my mistakes quickly. I improved more in this course than in any other."',
      rating: 4,
    },
    {
      id: '6',
      quote:
        '"I recommend this to everyone who wants to think more clearly and communicate more effectively."',
      rating: 5,
    },
  ],
};
