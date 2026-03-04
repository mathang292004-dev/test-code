'use client';

import { CourseOverviewSection } from './components/CourseOverviewSection';
import { EducatorsSection } from './components/EducatorsSection';
import { ExploreTheCourseBanner } from './components/ExploreTheCourseBanner';
import { ExploreTheCourseHero } from './components/ExploreTheCourseHero';
import { SampleCourseExercises } from './components/SampleCourseExercises';

const ExploreTheCoursePage = () => (
  <div className="overflow-x-hidden">
    <ExploreTheCourseHero />
    <CourseOverviewSection />
    <EducatorsSection />
    <SampleCourseExercises />
    <ExploreTheCourseBanner />
  </div>
);

export default ExploreTheCoursePage;
