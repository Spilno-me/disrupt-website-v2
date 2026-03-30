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
import { SEOHead } from '@/components/SEOHead'
import { WebPageSchema } from '@/components/StructuredData'

function About() {
  const { renderNavLink, renderContactLink, onLogoClick } = useRouterNavigation()

  return (
    <PageLayout
      renderNavLink={renderNavLink}
      renderContactLink={renderContactLink}
      onLogoClick={onLogoClick}
    >
      <SEOHead
        title="About Us - Our Mission & Vision"
        description="Learn about Disrupt Inc., our mission to make workplaces safer through AI-powered compliance automation, our values, and the team behind the technology."
        canonical="/about"
      />
      <WebPageSchema
        name="About Disrupt Inc."
        description="Our mission to make workplaces safer through AI-powered compliance automation."
        url="/about"
      />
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
