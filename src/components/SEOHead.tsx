import { useEffect } from 'react'

type SEOHeadProps = {
  title: string
  description: string
  canonical: string
  ogType?: string
  ogImage?: string
  noindex?: boolean
}

const SITE_NAME = 'Disrupt Inc.'
const BASE_URL = 'https://disrupt.inc'
const DEFAULT_OG_IMAGE = `${BASE_URL}/assets/hero_bg_optimized.jpg`
const DEFAULT_TITLE = `${SITE_NAME} - AI-Powered Automation Solutions`
const DEFAULT_DESCRIPTION =
  'AI-powered automation solutions that eliminate inefficiency and reduce costs.'

export function SEOHead({
  title,
  description,
  canonical,
  ogType = 'website',
  ogImage = DEFAULT_OG_IMAGE,
  noindex = false,
}: SEOHeadProps) {
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`
  const canonicalUrl = `${BASE_URL}${canonical}`

  useEffect(() => {
    document.title = fullTitle

    setMeta('description', description)
    setMeta('robots', noindex ? 'noindex, nofollow' : 'index, follow')

    setMetaProperty('og:title', fullTitle)
    setMetaProperty('og:description', description)
    setMetaProperty('og:url', canonicalUrl)
    setMetaProperty('og:type', ogType)
    setMetaProperty('og:image', ogImage)
    setMetaProperty('og:site_name', SITE_NAME)

    setMetaProperty('twitter:card', 'summary_large_image')
    setMetaProperty('twitter:title', fullTitle)
    setMetaProperty('twitter:description', description)
    setMetaProperty('twitter:url', canonicalUrl)
    setMetaProperty('twitter:image', ogImage)

    setLink('canonical', canonicalUrl)

    return () => {
      document.title = DEFAULT_TITLE
      setMeta('description', DEFAULT_DESCRIPTION)
      setMeta('robots', 'index, follow')
      setMetaProperty('og:title', DEFAULT_TITLE)
      setMetaProperty('og:description', DEFAULT_DESCRIPTION)
      setMetaProperty('og:url', BASE_URL)
      setMetaProperty('og:type', 'website')
      setLink('canonical', `${BASE_URL}/`)
    }
  }, [fullTitle, description, canonicalUrl, ogType, ogImage, noindex])

  return null
}

function setMeta(name: string, content: string) {
  let el = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement | null
  if (!el) {
    el = document.createElement('meta')
    el.name = name
    document.head.appendChild(el)
  }
  el.content = content
}

function setMetaProperty(property: string, content: string) {
  let el = document.querySelector(`meta[property="${property}"]`) as HTMLMetaElement | null
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute('property', property)
    document.head.appendChild(el)
  }
  el.content = content
}

function setLink(rel: string, href: string) {
  let el = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null
  if (!el) {
    el = document.createElement('link')
    el.rel = rel
    document.head.appendChild(el)
  }
  el.href = href
}
