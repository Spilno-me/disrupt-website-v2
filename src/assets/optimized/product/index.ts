// Product Hero Frame
import productHeroFrameAvif from './product-hero-frame.avif'
import productHeroFrameWebp from './product-hero-frame.webp'
import productHeroFramePng from './product-hero-frame.png'
import productHeroPlaceholder from '../placeholders/product-hero-frame-placeholder.webp'

// Industry - Construction
import constructionDesktopAvif from './industry-construction-desktop.avif'
import constructionDesktopWebp from './industry-construction-desktop.webp'
import constructionDesktopPng from './industry-construction-desktop.png'
import constructionTabletAvif from './industry-construction-tablet.avif'
import constructionTabletWebp from './industry-construction-tablet.webp'
import constructionTabletPng from './industry-construction-tablet.png'
import constructionMobileAvif from './industry-construction-mobile.avif'
import constructionMobileWebp from './industry-construction-mobile.webp'
import constructionMobilePng from './industry-construction-mobile.png'

// Industry - Manufacturing
import manufacturingDesktopAvif from './industry-manufacturing-desktop.avif'
import manufacturingDesktopWebp from './industry-manufacturing-desktop.webp'
import manufacturingDesktopPng from './industry-manufacturing-desktop.png'
import manufacturingTabletAvif from './industry-manufacturing-tablet.avif'
import manufacturingTabletWebp from './industry-manufacturing-tablet.webp'
import manufacturingTabletPng from './industry-manufacturing-tablet.png'
import manufacturingMobileAvif from './industry-manufacturing-mobile.avif'
import manufacturingMobileWebp from './industry-manufacturing-mobile.webp'
import manufacturingMobilePng from './industry-manufacturing-mobile.png'

// Industry - Energy
import energyDesktopAvif from './industry-energy-desktop.avif'
import energyDesktopWebp from './industry-energy-desktop.webp'
import energyDesktopPng from './industry-energy-desktop.png'
import energyTabletAvif from './industry-energy-tablet.avif'
import energyTabletWebp from './industry-energy-tablet.webp'
import energyTabletPng from './industry-energy-tablet.png'
import energyMobileAvif from './industry-energy-mobile.avif'
import energyMobileWebp from './industry-energy-mobile.webp'
import energyMobilePng from './industry-energy-mobile.png'

// Industry - Pharma
import pharmaDesktopAvif from './industry-pharma-desktop.avif'
import pharmaDesktopWebp from './industry-pharma-desktop.webp'
import pharmaDesktopPng from './industry-pharma-desktop.png'
import pharmaTabletAvif from './industry-pharma-tablet.avif'
import pharmaTabletWebp from './industry-pharma-tablet.webp'
import pharmaTabletPng from './industry-pharma-tablet.png'
import pharmaMobileAvif from './industry-pharma-mobile.avif'
import pharmaMobileWebp from './industry-pharma-mobile.webp'
import pharmaMobilePng from './industry-pharma-mobile.png'

// Industry - Logistics
import logisticsDesktopAvif from './industry-logistics-desktop.avif'
import logisticsDesktopWebp from './industry-logistics-desktop.webp'
import logisticsDesktopPng from './industry-logistics-desktop.png'
import logisticsTabletAvif from './industry-logistics-tablet.avif'
import logisticsTabletWebp from './industry-logistics-tablet.webp'
import logisticsTabletPng from './industry-logistics-tablet.png'
import logisticsMobileAvif from './industry-logistics-mobile.avif'
import logisticsMobileWebp from './industry-logistics-mobile.webp'
import logisticsMobilePng from './industry-logistics-mobile.png'

// Placeholders
import constructionPlaceholder from '../placeholders/industry-construction-desktop-placeholder.webp'
import manufacturingPlaceholder from '../placeholders/industry-manufacturing-desktop-placeholder.webp'
import energyPlaceholder from '../placeholders/industry-energy-desktop-placeholder.webp'
import pharmaPlaceholder from '../placeholders/industry-pharma-desktop-placeholder.webp'
import logisticsPlaceholder from '../placeholders/industry-logistics-desktop-placeholder.webp'

export const productImages = {
  productHero: {
    // Using the same image for all breakpoints since only one size exists
    mobile: {
      avif: productHeroFrameAvif,
      webp: productHeroFrameWebp,
      fallback: productHeroFramePng,
    },
    tablet: {
      avif: productHeroFrameAvif,
      webp: productHeroFrameWebp,
      fallback: productHeroFramePng,
    },
    desktop: {
      avif: productHeroFrameAvif,
      webp: productHeroFrameWebp,
      fallback: productHeroFramePng,
    },
    placeholder: productHeroPlaceholder,
  },
}

export const industryImages = {
  construction: {
    desktop: { avif: constructionDesktopAvif, webp: constructionDesktopWebp, fallback: constructionDesktopPng },
    tablet: { avif: constructionTabletAvif, webp: constructionTabletWebp, fallback: constructionTabletPng },
    mobile: { avif: constructionMobileAvif, webp: constructionMobileWebp, fallback: constructionMobilePng },
    placeholder: constructionPlaceholder,
  },
  manufacturing: {
    desktop: { avif: manufacturingDesktopAvif, webp: manufacturingDesktopWebp, fallback: manufacturingDesktopPng },
    tablet: { avif: manufacturingTabletAvif, webp: manufacturingTabletWebp, fallback: manufacturingTabletPng },
    mobile: { avif: manufacturingMobileAvif, webp: manufacturingMobileWebp, fallback: manufacturingMobilePng },
    placeholder: manufacturingPlaceholder,
  },
  energy: {
    desktop: { avif: energyDesktopAvif, webp: energyDesktopWebp, fallback: energyDesktopPng },
    tablet: { avif: energyTabletAvif, webp: energyTabletWebp, fallback: energyTabletPng },
    mobile: { avif: energyMobileAvif, webp: energyMobileWebp, fallback: energyMobilePng },
    placeholder: energyPlaceholder,
  },
  pharma: {
    desktop: { avif: pharmaDesktopAvif, webp: pharmaDesktopWebp, fallback: pharmaDesktopPng },
    tablet: { avif: pharmaTabletAvif, webp: pharmaTabletWebp, fallback: pharmaTabletPng },
    mobile: { avif: pharmaMobileAvif, webp: pharmaMobileWebp, fallback: pharmaMobilePng },
    placeholder: pharmaPlaceholder,
  },
  logistics: {
    desktop: { avif: logisticsDesktopAvif, webp: logisticsDesktopWebp, fallback: logisticsDesktopPng },
    tablet: { avif: logisticsTabletAvif, webp: logisticsTabletWebp, fallback: logisticsTabletPng },
    mobile: { avif: logisticsMobileAvif, webp: logisticsMobileWebp, fallback: logisticsMobilePng },
    placeholder: logisticsPlaceholder,
  },
}
