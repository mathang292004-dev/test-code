export const exploreTheCourseHeroData = {
  title: 'Explore the Course',
  // highlightText: 'Explore',
  description: '',
  subtitle:
    'Preview lessons like a student, browse resources from other instructors, and experience what your students will get out of the course.',
  buttonText: 'Book a Demo',
};

export const courseOverviewData = {
  title: {
    title: 'Course Overview',
    highlightText: 'Course',
  },
  description:
    'The Course is an immersive platform that builds students’ habits of mind for critical thinking and productive disagreements at scale. It is designed to embed seamlessly in a wide variety of academic courses and programs.',
};

export type CourseOverviewTabId =
  | 'course-content'
  | 'pedagogy'
  | 'how-it-works'
  | 'student-outcomes';

export interface CourseOverviewTab {
  id: CourseOverviewTabId;
  label: string;
  icon: string;
}

export interface CourseOverviewSectionProps {
  className?: string;
}

export const courseOverviewTabs: CourseOverviewTab[] = [
  { id: 'course-content', label: 'Course Content', icon: 'course-content' },
  { id: 'pedagogy', label: 'Pedagogy', icon: 'pedagogy' },
  { id: 'how-it-works', label: 'How it works', icon: 'how-it-works' },
  { id: 'student-outcomes', label: 'Student Outcomes', icon: 'student-outcomes' },
];

export interface ModuleCard {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface ModuleCardProps {
  title: string;
  description: string;
  icon: string;
  className?: string;
}

export interface ThinkArgumentsModulesProps {
  className?: string;
}

export const thinkArgumentsModulesData = {
  title: 'thinkARGUMENTS Modules',
  modules: [
    {
      id: 'diagnostic',
      title: 'Diagnostic',
      description:
        'Introduces and motivates critical thinking as a habit students can improve over time.',
      icon: 'diagnostic',
    },
    {
      id: 'basics',
      title: 'Basics',
      description: 'A cross-disciplinary introduction to arguments and their components.',
      icon: 'basics',
    },
    {
      id: 'analysis',
      title: 'Analysis',
      description:
        'A toolkit for interpreting arguments fairly, and evaluating them for strength and truth.',
      icon: 'analysis',
    },
    {
      id: 'assumptions',
      title: 'Assumptions',
      description:
        'A step-by-step process to uncover hidden assumptions and improve the quality of disagreements.',
      icon: 'assumptions',
    },
  ] as ModuleCard[],
};

export interface PedagogyItem {
  id: string;
  title: string;
  description: string;
  image: string;
}

export interface PedagogyContentProps {
  className?: string;
}

export const pedagogyTabData = {
  title: 'The Tools We Use to Teach Habits of Mind',
  items: [
    {
      id: 'argument-mapping',
      title: 'Argument Mapping',
      description:
        'Visually illuminates the structure of reasoning. Through Argument Mapping, participants uncover logical errors, and unstated assumptions.',
      image: 'argument-mapping',
    },
    {
      id: 'systematic-empathy',
      title: 'Systematic Empathy',
      description:
        'A step-by-step process in which students slow down, listen, and ask questions for accuracy. Through Systematic Empathy, opponents understand each other’s perspectives.',
      image: 'systematic-empathy',
    },
    {
      id: 'mastery-learning',
      title: 'Mastery Learning',
      description:
        'Our mastery learning platform meets each student at their starting skillset, customizing the amount of practice and instruction to each students; needs.',
      image: 'valid-arguments',
    },
    {
      id: 'valid-arguments',
      title: 'Valid Arguments',
      description:
        'Participants use the concept of a valid argument to collaboratively work together to identify hidden assumptions in an argument before evaluating it.',
      image: 'mastery-learning',
    },
  ] as PedagogyItem[],
};

export interface HowItWorksStep {
  id: string;
  step: string;
  description: string;
  image: string;
}

export interface StepCardProps {
  step: string;
  description: string;
  image: string;
  isReversed: boolean;
}

export interface HowItWorksContentProps {
  className?: string;
}

export const howItWorksTabData = {
  title: "How it's Work?",
  steps: [
    {
      id: 'step-1',
      step: 'Step 1',
      description:
        'Students watch short animated videos that define key concepts and model key critical thinking skills.',
      image: 'step-1',
    },
    {
      id: 'step-2',
      step: 'Step 2',
      description:
        'Students work at their own pace to practice target skills with thousands of practice exercise at their disposal.\nFeedback appears instantly upon submission at the bottom of each practice question. The goal? Practice until you get a streak!',
      image: 'step-2',
    },
    {
      id: 'step-3',
      step: 'Step 3',
      description:
        "Student gauge their skill growth at the end of each lesson using a summative assessment called a Mastery Check. If a student passes the mastery check, they move on to the next lesson.\nIf they don't pass? No worries, and no penalty! Students review the feedback and return to take a new, different version of the same Mastery Check when they're ready.",
      image: 'step-3',
    },
    {
      id: 'step-4',
      step: 'Stuck ? Ask for Help',
      description:
        "Anyone can reach out to the Thinker team in the chat for support and tutoring. We're here to help both students and faculty.",
      image: 'step-4',
    },
  ] as HowItWorksStep[],
};

export interface StudentOutcome {
  id: string;
  track: string;
  image: string;
  points: string[];
}

export interface OutcomeCardProps {
  track: string;
  image: string;
  points: string[];
}

export interface StudentOutcomesContentProps {
  className?: string;
}

export const studentOutcomesTabData = {
  outcomes: [
    {
      id: 'analysis-outcomes',
      track: 'ANALYSIS',
      image: 'analysis-outcomes',
      points: [
        'Have a framework for understanding and evaluating arguments.',
        'Have a common vocabulary when talking about arguments.',
        'Extract a structure from text to understand arguments better.',
        'Know what argument components and structures to look for when reading an argument.',
      ],
    },
    {
      id: 'assumptions-outcomes',
      track: 'ASSUMPTIONS',
      image: 'assumptions-outcomes',
      points: [
        'Have confidence in discussing controversial topics.',
        'Recognize where more information or context is needed in an argument.',
        'Uncover hidden assumptions in an argument.',
        'Know where to be skeptical and have reservations about claims.',
      ],
    },
  ] as StudentOutcome[],
};

export interface VideoPlayerProps {
  subtitle: string;
  onLike?: () => void;
  VIMEO_VIDEO_ID?: string;
}

export const educatorsSectionData = {
  title: {
    title: 'What Educators are Saying',
    highlightText: 'Educators',
  },
  description:
    'Hear from educators who use The Course to strengthen critical thinking and classroom discourse.',
  videoSubtitle: 'From Discord To Discourse',
};

export type SampleExerciseTabId = 'basics' | 'analysis' | 'assumptions';

export interface SampleExerciseTab {
  id: SampleExerciseTabId;
  label: string;
  icon: string;
}

export interface LessonExercise {
  exerciseTitle: string;
  dueDate: string;
  isBonus: boolean;
  passage: string;
  question: string;
  options: string[];
}

export interface SampleLesson {
  id: string;
  number: string;
  title: string;
  tabId: SampleExerciseTabId;
  image: string;
  exercise: LessonExercise;
}

export interface LessonSidebarProps {
  lessons: SampleLesson[];
  activeLesson: string;
  onLessonChange: (lessonId: string) => void;
}

export interface ExercisePreviewProps {
  lesson: SampleLesson | undefined;
}

export interface SampleCourseExercisesProps {
  className?: string;
}

export const sampleCourseExercisesData = {
  title: {
    title: 'Sample Course Exercises',
    highlightText: 'Exercises',
  },
  description:
    'The Course is built with thousands of short, interactive exercises that help learners develop key habits through guided questions and interactive feedback.',
};

export const sampleExerciseTabs: SampleExerciseTab[] = [
  { id: 'basics', label: 'Basics', icon: 'basics' },
  { id: 'analysis', label: 'Analysis', icon: 'analysis' },
  { id: 'assumptions', label: 'Assumptions', icon: 'assumptions' },
];

export const sampleLessons: SampleLesson[] = [
  {
    id: 'basics-1',
    number: '01',
    title: 'Basics Lesson 1',
    tabId: 'basics',
    image: 'basics-1',
    exercise: {
      exerciseTitle: '1.3 Argument vs. Description',
      dueDate: 'N/A',
      isBonus: true,
      passage:
        'Social media platforms have changed how people communicate, share information, and form communities. However, studies suggest that excessive social media use is linked to increased feelings of loneliness and anxiety. Thus, setting boundaries on social media use is important for mental health.',
      question: 'Is the passage an argument or description?',
      options: ['Argument', 'Description'],
    },
  },
  {
    id: 'basics-2',
    number: '02',
    title: 'Basics Lesson 2',
    tabId: 'basics',
    image: 'basics-2',
    exercise: {
      exerciseTitle: '1.4 Identifying Conclusions',
      dueDate: 'N/A',
      isBonus: false,
      passage:
        'Research shows that students who take handwritten notes retain information better than those who type. Handwriting engages motor skills and requires summarization. Therefore, students should consider handwriting notes for better learning outcomes.',
      question: 'What is the main conclusion of this passage?',
      options: ['Handwriting engages motor skills', 'Students should handwrite notes'],
    },
  },
  {
    id: 'analysis-1',
    number: '01',
    title: 'Analysis Lesson 1',
    tabId: 'analysis',
    image: 'analysis-1',
    exercise: {
      exerciseTitle: '2.1 Evaluating Evidence',
      dueDate: 'N/A',
      isBonus: false,
      passage:
        'A recent study found that 85% of participants who exercised regularly reported improved mood. The researchers concluded that exercise is the most effective treatment for depression. However, the study only included healthy adults aged 20-30.',
      question: 'What is a potential weakness in this argument?',
      options: ['Limited sample demographics', 'Exercise improves mood'],
    },
  },
  {
    id: 'analysis-2',
    number: '02',
    title: 'Analysis Lesson 2',
    tabId: 'analysis',
    image: 'analysis-2',
    exercise: {
      exerciseTitle: '2.3 Strength of Arguments',
      dueDate: 'N/A',
      isBonus: true,
      passage:
        'All mammals breathe air. Whales are mammals. Therefore, whales breathe air. This is supported by the fact that whales surface regularly to inhale through their blowholes.',
      question: 'How would you rate the strength of this argument?',
      options: ['Strong', 'Weak'],
    },
  },
  {
    id: 'assumptions-1',
    number: '01',
    title: 'Assumptions Lesson 1',
    tabId: 'assumptions',
    image: 'assumptions-1',
    exercise: {
      exerciseTitle: '3.1 Hidden Assumptions',
      dueDate: 'N/A',
      isBonus: false,
      passage:
        'The city should invest in more bicycle lanes because cycling reduces traffic congestion. Cities like Amsterdam have extensive bike infrastructure and less traffic. Our city would benefit from following this model.',
      question: 'What assumption does this argument rely on?',
      options: ['Our city is similar to Amsterdam', 'Cycling is popular everywhere'],
    },
  },
  {
    id: 'assumptions-2',
    number: '02',
    title: 'Assumptions Lesson 2',
    tabId: 'assumptions',
    image: 'assumptions-2',
    exercise: {
      exerciseTitle: '3.2 Questioning Assumptions',
      dueDate: 'N/A',
      isBonus: true,
      passage:
        'Online learning is just as effective as in-person instruction because students can access materials anytime. Many universities now offer fully online degrees, proving that physical classrooms are unnecessary.',
      question: 'Which assumption is most questionable?',
      options: ['Access equals effectiveness', 'Universities always make good decisions'],
    },
  },
];

export const sampleExerciseSidebarData = {
  title: 'Inside the Course Experience',
  description: 'Explore sample questions using the buttons above and below.',
};

export const exploreTheCourseBannerData = {
  title: 'Learn More At A Demo',
  description:
    'Want to learn more about the program? Book a 20 minute demonstration with a team member on your own schedule. All demonstrations include extra time at the end for Q&A.',
  buttonText: 'Book a Demo Now',
};
