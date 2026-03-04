import CourseIconShadow from '@/assets/icons/CourseIconShadow.svg';
import GymShadow from '@/assets/icons/GymShadow.svg';
import LabShadow from '@/assets/icons/LabShadow.svg';
import LibraryShadow from '@/assets/icons/LibraryShadow.svg';
import FairInterpretationImg from '@/assets/images/FairInterpretation.webp';
import GoodArgumentsImg from '@/assets/images/GoodArguments.webp';
import TeamMember1Img from '@/assets/images/TeamMember1.webp';
import TeamMember2Img from '@/assets/images/TeamMember2.webp';
import TeamMember3Img from '@/assets/images/TeamMember3.webp';
import TeamMember4Img from '@/assets/images/TeamMember4.webp';
import TeamMember5Img from '@/assets/images/TeamMember5.webp';

export const heroSectionData = {
  title: 'Discord to Discourse',
  highlightText: 'Discourse',
  subtitle:
    'Civil discourse depends on how people think before they speak. Thinker is a 501c3 teaching the foundational thinking skills that make academic success and civil discourse possible.',
  cards: [
    {
      text: 'Half of college students lack the courage to say what they think.',
    },
    {
      text: 'Half of college graduates lack the habits needed for clear, reliable thinking.',
    },
  ],
  description:
    'Rather than tell students what to think when they disagree, we help students build foundational habits for clear, accurate thinking and engaging the merits of different perspectives when disagreements arise.',
  buttonText: 'Explore the online campus',
};

export const habitsSectionData = {
  title: {
    title: 'The Habits We Teach',
    highlightText: 'Habits',
  },
  description:
    'The ThinkerU online campus builds habits students need for academic success and courageous, productive disagreement.',
  cards: [
    {
      id: 'strong-reasoning-card',
      imageSrc: GoodArgumentsImg,
      imageAlt: 'Strong Reasoning diagram showing Assumption, Reason, and Claim',
      title: 'Strong Reasoning',
      description:
        'The habits of mind needed to understand and evaluate arguments for strength and truth.',
    },
    {
      id: 'fair-interpretation-card',
      imageSrc: FairInterpretationImg,
      imageAlt: 'Fair Interpretation illustration with two people communicating',
      title: 'Fair Interpretation',
      description:
        'The habits of mind to make disagreement constructive rather than combative.',
    },
  ],
};

export const environmentsSectionData = {
  title: {
    title: 'ThinkerU: Where Better Habits Form',
    highlightText: 'Better',
  },
  description:
    'Our four specialized programs are designed to build habits through research-backed methods.',
  cards: [
    {
      id: 'the-course',
      title: 'The Course',
      description: 'Where strong reasoning and fair interpretation become second nature.',
      statusText: 'Learn',
      linkHref: '/outcomes-impact',
      status: 'openable',
      shadowIconSrc: CourseIconShadow,
    },
    {
      id: 'the-gym',
      title: 'The Gym',
      description: 'Where habits get sharper with practice.',
      statusText: 'Practice',
      linkHref: '/updates',
      status: 'openable',
      shadowIconSrc: GymShadow,
    },
    {
      id: 'the-workshop',
      title: 'The Workshop',
      description: 'Where faculty collaborate to teach courageous thinking at scale.',
      statusText: 'Coming Fall 2026',
      status: 'coming-soon',
      shadowIconSrc: LabShadow,
    },
    {
      id: 'the-studio',
      title: 'The Studio',
      description: 'Where faculty use AI to illuminate reasoning for their students.',
      statusText: 'Coming Fall 2026',
      status: 'coming-soon',
      shadowIconSrc: LibraryShadow,
    },
  ],
};

export const teamSectionData = {
  title: {
    title: 'Meet the Thinker Team',
    highlightText: 'Meet',
  },
  description:
    'The leadership and builders behind Thinker\u2019s mission to strengthen reasoning and civil discourse.',
  members: [
    {
      id: 'anne',
      name: 'Anne L\u2019Hommedieu Sanderson',
      role: 'Executive Director',
      imageSrc: TeamMember1Img,
      bio: 'Anne L\u2019Hommedieu Sanderson is the Executive Director of ThinkerAnalytix. She brings extensive experience in education leadership and organizational strategy to the team, driving the mission of strengthening reasoning and civil discourse across higher education institutions.',
    },
    {
      id: 'aidan',
      name: 'Aidan Kestigian',
      role: 'COO/CSO',
      imageSrc: TeamMember2Img,
      bio: 'Aidan Kestigian serves as Chief Operating Officer and Chief Strategy Officer at ThinkerAnalytix. With a background in operations and strategic planning, Aidan oversees the day-to-day operations and long-term strategic direction of the organization.',
    },
    {
      id: 'priten',
      name: 'Priten Soundar-Shah',
      role: 'CTO',
      imageSrc: TeamMember3Img,
      bio: 'Priten Soundar-Shah is an educator, philosopher, and entrepreneur working at the intersection of technology and education. He is the founder of Pedagogy Ventures, which integrates cutting-edge technology with proven teaching strategies, and Academy 4 Social Civics, a nonprofit dedicated to civics education that prepares students to tackle future challenges. Through these ventures, he develops innovative solutions that help educators and students navigate rapid technological change.\n\nPriten is the author of the international bestseller AI & The Future of Education: Teaching in the Age of Artificial Intelligence (Wiley, 2023), and the forthcoming book Ethical Ed Tech in Schools: Philosophy, Policy, and Practice for Educators (Wiley, 2026). He also teaches social science courses at College Unbound, a bachelor\u2019s degree-granting institution focused on adult learners. He holds a B.A. in Philosophy from Harvard College and an M.Ed. in Education Policy and Management from the Harvard Graduate School of Education.',
    },
    {
      id: 'kayla',
      name: 'Kayla Heideman',
      role: 'Partner Success Manager',
      imageSrc: TeamMember4Img,
      bio: 'Kayla Heideman is the Partner Success Manager at ThinkerAnalytix. She graduated from Wheaton College (Massachusetts) in 2024 with a B.A. in Psychology and a specialization in Social Research. During her time at Wheaton, she served as a Teaching Assistant in the Psychology Department, worked as a Peer Writing Tutor and pursued multiple internships to build a strong foundation in research, education and outreach.',
    },
    {
      id: 'jeff',
      name: 'Jeff Hahn',
      role: 'Sales & Growth Lead',
      imageSrc: TeamMember5Img,
      bio: 'Jeff Hahn is the Sales & Growth Lead at ThinkerAnalytix. He brings a wealth of experience in business development and partnership building, helping to expand the reach of Thinker\u2019s programs across educational institutions nationwide.',
    },
    {
      id: 'john',
      name: 'John Skavlem',
      role: 'Development Lead',
      imageSrc: TeamMember1Img,
      bio: 'John Skavlem is the Development Lead at ThinkerAnalytix. He leads the engineering team in building and maintaining the ThinkerU platform, ensuring a seamless and impactful learning experience for students and educators.',
    },
  ],
};

export const grantSectionData = {
  title: {
    title: 'The Largest Study of its Kind',
    highlightText: 'Largest',
  },
  paragraphs: [
    {
      id: 1,
      text: 'A new four-year, $4 million federal grant is testing a "thinker-first" approach to campus civil discourse: to improve campus discourse, help students develop their individual thinking habits first, then put them in dialogue with those who disagree.',
    },
    {
      id: 2,
      text: 'Co-designed and drafted by Thinker, NC State, and the University of Notre Dame, and in partnership with the nonprofit Disagree Wisely, "Integrating Civil Discourse into the Curriculum" (ICDC) is the largest coordinated effort to study and strengthen civil discourse in U.S. higher education to date.',
    },
  ],
};

export const ctaBannerData = {
  title: 'Ready To Build Better Thinking Habits',
  description:
    'Join educators from leading institutions who are transforming how students engage with complex ideas and civil discourse.',
  buttonText: 'Book a Demo Now',
};
