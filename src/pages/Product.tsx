import {
  PageLayout,
  ProductHeroSection,
  IndustryCarouselSection,
  FeaturesGridSection,
  ROICalculatorSection,
  PricingCardsSection,
  StrategicAdvisorySection,
  FAQSection,
  ReadyToAchieveSection,
  ContactSection,
  ScrollToTopButton,
} from '@adrozdenko/design-system'
import type { Industry } from '@adrozdenko/design-system'
import { Building2, Factory, Zap, Pill, Truck } from 'lucide-react'
import { productImages, industryImages } from '@/assets/optimized/product'
import { useRouterNavigation } from '@/hooks/useRouterNavigation'
import { SEOHead } from '@/components/SEOHead'
import { WebPageSchema } from '@/components/StructuredData'

const INDUSTRIES: Industry[] = [
  {
    id: 'construction',
    name: 'Construction',
    icon: Building2,
    description: 'Streamline site safety compliance with real-time incident tracking and automated reporting.',
    images: industryImages.construction,
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    icon: Factory,
    description: 'Optimize plant safety protocols with predictive risk analysis and workflow automation.',
    images: industryImages.manufacturing,
  },
  {
    id: 'energy',
    name: 'Energy',
    icon: Zap,
    description: 'Ensure regulatory compliance across distributed assets with centralized monitoring.',
    images: industryImages.energy,
  },
  {
    id: 'pharma',
    name: 'Pharma',
    icon: Pill,
    description: 'Maintain GxP compliance with automated documentation and audit trail management.',
    images: industryImages.pharma,
  },
  {
    id: 'logistics',
    name: 'Logistics',
    icon: Truck,
    description: 'Maintain rigorous standards with automated regulatory checks.',
    images: industryImages.logistics,
  },
]

function Product() {
  const { renderNavLink, renderContactLink, onLogoClick } = useRouterNavigation()

  return (
    <PageLayout
      renderNavLink={renderNavLink}
      renderContactLink={renderContactLink}
      onLogoClick={onLogoClick}
    >
      <SEOHead
        title="Product - AI Compliance & Safety Platform"
        description="Streamline workplace safety compliance with AI-powered automation. Real-time incident tracking, predictive risk analysis, and automated reporting for construction, manufacturing, energy, pharma, and logistics."
        canonical="/product"
      />
      <WebPageSchema
        name="Product - AI Compliance & Safety Platform"
        description="Streamline workplace safety compliance with AI-powered automation."
        url="/product"
      />
      <ProductHeroSection backgroundImage={productImages.productHero} />
      <IndustryCarouselSection industries={INDUSTRIES} />
      <FeaturesGridSection />
      <ROICalculatorSection />
      <PricingCardsSection />
      <StrategicAdvisorySection />
      <ReadyToAchieveSection />
      <FAQSection />
      <ContactSection />
      <ScrollToTopButton />
    </PageLayout>
  )
}

export default Product
