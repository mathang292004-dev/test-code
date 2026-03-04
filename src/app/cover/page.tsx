'use client';

import { CTABannerSection } from './components/BannerSection';
import { CoverPageHero } from './components/CoverPageHero';
import { EnvironmentsSection } from './components/EnvironmentsSection';
import { GrantSection } from './components/GrantSection';
import { HabitsSection } from './components/HabitsSection';
import { TeamSection } from './components/TeamSection';

const CoverPage = () => (
  <>
    <CoverPageHero />
    <HabitsSection />
    <EnvironmentsSection />
    <TeamSection />
    <CTABannerSection />
    <GrantSection />
  </>
);

export default CoverPage;
