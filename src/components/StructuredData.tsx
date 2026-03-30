import { useEffect, useMemo } from 'react'

const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Disrupt Inc.',
  url: 'https://disrupt.inc',
  logo: 'https://disrupt.inc/favicon_dark.svg',
  description:
    'AI-powered automation solutions that eliminate inefficiency and reduce costs.',
  contactPoint: {
    '@type': 'ContactPoint',
    email: 'contact@disruptinc.io',
    contactType: 'customer service',
  },
  sameAs: ['https://linkedin.com/company/disrupt-software'],
}

const WEBSITE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Disrupt Inc.',
  url: 'https://disrupt.inc',
}

type WebPageSchemaProps = {
  name: string
  description: string
  url: string
}

export function OrganizationSchema() {
  return <JsonLd data={ORGANIZATION_SCHEMA} id="org-schema" />
}

export function WebSiteSchema() {
  return <JsonLd data={WEBSITE_SCHEMA} id="website-schema" />
}

export function WebPageSchema({ name, description, url }: WebPageSchemaProps) {
  const data = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name,
      description,
      url: `https://disrupt.inc${url}`,
      isPartOf: { '@id': 'https://disrupt.inc/#website' },
    }),
    [name, description, url],
  )
  return <JsonLd data={data} id={`webpage-schema-${url}`} />
}

function JsonLd({ data, id }: { data: Record<string, unknown>; id: string }) {
  useEffect(() => {
    let script = document.getElementById(id) as HTMLScriptElement | null
    if (!script) {
      script = document.createElement('script')
      script.id = id
      script.type = 'application/ld+json'
      document.head.appendChild(script)
    }
    script.textContent = JSON.stringify(data)

    return () => {
      script?.remove()
    }
  }, [data, id])

  return null
}
