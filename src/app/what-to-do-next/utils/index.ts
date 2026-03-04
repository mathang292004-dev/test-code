export const whatToDoNextHeroData = {
  title: 'Take the Next Step',
  highlightText: 'Next Step',
  subtitle: "Build students' motivation, spread the word.",
};

export const getStartedSectionData = {
  title: {
    title: 'Get Started in a Way That Fits Your Role',
    highlightText: 'Started',
  },
  description: 'Select the resources and entry points most relevant to you',
  cards: [
    {
      id: 'instructor-account',
      title: 'Make an Instructor Account',
      description:
        'Create a free account to take the entire course, view the full set of teaching resources, and start onboarding students.',
      buttonText: 'Create Account',
      buttonIcon: 'create' as const,
    },
    {
      id: 'share-colleagues',
      title: 'Share with your Colleagues',
      description:
        'Invite colleagues to explore the Thinker Course using a concise, shareable overview designed for faculty, departments, and leadership.',
      buttonText: 'Share',
      buttonIcon: 'share' as const,
    },
  ],
};

export const pitchVideoSectionData = {
  title: 'Pitch It to Your Students',
  description:
    'Introduce The Course to your students using this short video. It explains what The Course is and why it matters.',
  videoUrl: '/videos/pitch-video.mp4',
  videoPoster: '/images/video-thumbnail.jpg',
};

export const instructorResourcesData = {
  title: {
    title: 'Browse Our Instructor Resources',
    highlightText: 'Resources',
  },
  description:
    'A full instructor library is available inside The Course, complete with an instructor guide, resources from past workshops, in-class assessment tools, and materials from expert instructors in the Thinker network.',
  cards: [
    {
      id: 'instructor-library',
      title: 'Access the Instructor Library',
      description:
        'Explore curated teaching resources, guides, and materials designed to support effective instruction.',
      buttonText: 'Access Resources',
      buttonIcon: 'access' as const,
    },
    {
      id: 'white-paper',
      title: 'Download Our White Paper',
      description:
        'Discover how research, instructional design, and learning outcomes guide the Thinker approach.',
      buttonText: 'Download',
      buttonIcon: 'download' as const,
    },
    {
      id: 'onboarding-steps',
      title: 'Download Onboarding Steps',
      description:
        'A practical, step-by-step guide to implementing The Course in your course with minimal setup.',
      buttonText: 'Download',
      buttonIcon: 'download' as const,
    },
  ],
};

export const demoBannerData = {
  title: 'Learn More At a Demo',
  description:
    'Want to learn more about the program? Book a 20 minute demonstration with a team member on your own schedule. All demonstrations include extra time at the end for Q&A.',
  buttonText: 'Book a Demo Now',
};
