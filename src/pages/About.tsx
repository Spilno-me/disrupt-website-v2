import {
  PageLayout,
  AboutHeroSection,
  OurStorySection,
  OurMissionSection,
  OurVisionSection,
  OurValuesSection,
  AboutProofSection,
  PartnersSection,
  ContactSection,
} from '@adrozdenko/design-system'
import { aboutImages } from '@/assets/optimized/about'
import { useRouterNavigation } from '@/hooks/useRouterNavigation'

function About() {
  const { renderNavLink, renderContactLink, onLogoClick } = useRouterNavigation()

  return (
    <PageLayout
      renderNavLink={renderNavLink}
      renderContactLink={renderContactLink}
      onLogoClick={onLogoClick}
    >
      <AboutHeroSection backgroundImage={aboutImages.aboutHero} />
      <OurStorySection image={aboutImages.ourStory} />
      <OurMissionSection image={aboutImages.ourMission} />
      <OurVisionSection image={aboutImages.ourVision} />
      <OurValuesSection image={aboutImages.ourValues} />
      <AboutProofSection image={aboutImages.proofAtGlance} />
      <PartnersSection image={aboutImages.partners} />
      <ContactSection />
    </PageLayout>
  )
}

export default About
