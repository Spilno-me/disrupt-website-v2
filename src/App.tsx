import { Toaster } from 'sonner'
import {
  TooltipProvider,
  PageLayout,
  HeroSection,
  AIPlatformSection,
  WhatDisruptDoesSection,
  ProofSection,
  WhoWeHelpSection,
  WhyDifferentSection,
  FutureCapabilitiesSection,
  ContactSection,
} from '@adrozdenko/design-system'
import { optimizedImages } from '@/assets/optimized'
import { I18nLoader } from '@/components/I18nLoader'
import { SEOHead } from '@/components/SEOHead'
import { OrganizationSchema, WebSiteSchema, WebPageSchema } from '@/components/StructuredData'
import { useRouterNavigation } from '@/hooks/useRouterNavigation'

function App() {
  const { renderNavLink, renderContactLink, onLogoClick } = useRouterNavigation()

  return (
    <I18nLoader>
      <TooltipProvider>
        <SEOHead
          title="AI-Powered Automation Solutions"
          description="AI-powered automation solutions that eliminate inefficiency and reduce costs. Free your teams from repetitive tasks to focus on meaningful impact."
          canonical="/"
        />
        <OrganizationSchema />
        <WebSiteSchema />
        <WebPageSchema
          name="Disrupt Inc. - AI-Powered Automation Solutions"
          description="AI-powered automation solutions that eliminate inefficiency and reduce costs."
          url="/"
        />
        <PageLayout
          renderNavLink={renderNavLink}
          renderContactLink={renderContactLink}
          onLogoClick={onLogoClick}
        >
          <HeroSection
            title="Protect People"
            rotatingTitles={['Protect People', 'Empower Strategy', 'Cut the Admin']}
            subtitle="Compliance should make workplaces safer and decisions smarter — not bury teams in forms."
            backgroundImage={optimizedImages.heroFrame}
            layout="center"
            showParticles={true}
            showGridBlob={false}
          />
          <AIPlatformSection image={optimizedImages.feature1} />
          <WhoWeHelpSection image={optimizedImages.whoWeHelp} />
          <WhatDisruptDoesSection />
          <ProofSection image={optimizedImages.feature2} />
          <WhyDifferentSection image={optimizedImages.feature4} />
          <FutureCapabilitiesSection image={optimizedImages.feature5} />
          <ContactSection />
        </PageLayout>

        <Toaster position="top-right" />
      </TooltipProvider>
    </I18nLoader>
  )
}

export default App
