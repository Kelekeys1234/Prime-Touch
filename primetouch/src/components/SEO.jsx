import { useEffect } from 'react'
import { EMAIL, PHONE } from '../data/site.js'

const pageMetadata = {
  '/': {
    title: 'Cleaning Services Edmonton | Prime Touch Cleaning',
    description: 'Looking for cleaning services in Edmonton? Prime Touch provides residential, deep, commercial and rental cleaning, plus moving, lawn care and snow removal services.',
  },
  '/about': {
    title: 'About Prime Touch | Edmonton Cleaning Company',
    description: 'Meet Prime Touch Cleaning & Home Services Ltd., a professional cleaning company serving homes, workplaces and rental properties in Edmonton and nearby communities.',
  },
  '/services': {
    title: 'Cleaning & Home Services in Edmonton | Prime Touch',
    description: 'Explore residential, deep, commercial and short-term rental cleaning in Edmonton, along with moving support, lawn care and snow removal. Request a quote.',
  },
  '/how-it-works': {
    title: 'How to Book Edmonton Cleaning Services | Prime Touch',
    description: 'Request a Prime Touch quote for cleaning or home services in Edmonton. Share your property details, review your quote and schedule a convenient service time.',
  },
  '/faq': {
    title: 'Edmonton Cleaning Services FAQs | Prime Touch',
    description: 'Find answers about Prime Touch cleaning services, service areas, cleaning options and quotes in Edmonton and surrounding communities.',
  },
  '/contact': {
    title: 'Contact Prime Touch | Edmonton Cleaning Quotes',
    description: 'Contact Prime Touch for a quote on residential, commercial or rental cleaning in Edmonton, or ask about our other home services.',
  },
}

export default function SEO({ pathname }) {
  useEffect(() => {
    const page = pageMetadata[pathname] || pageMetadata['/']
    const canonicalUrl = new URL(pathname === '/' ? '/' : pathname.replace(/\/$/, ''), window.location.origin).href
    document.title = page.title
    const setMeta = (selector, attribute, value, create) => {
      let element = document.head.querySelector(selector)
      if (!element) {
        element = document.createElement('meta')
        Object.entries(create).forEach(([key, val]) => element.setAttribute(key, val))
        document.head.appendChild(element)
      }
      element.setAttribute(attribute, value)
    }
    setMeta('meta[name="description"]', 'content', page.description, { name: 'description' })
    setMeta('meta[property="og:title"]', 'content', page.title, { property: 'og:title' })
    setMeta('meta[property="og:description"]', 'content', page.description, { property: 'og:description' })
    setMeta('meta[property="og:type"]', 'content', 'website', { property: 'og:type' })
    setMeta('meta[property="og:url"]', 'content', canonicalUrl, { property: 'og:url' })
    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = canonicalUrl

    const business = {
      '@context': 'https://schema.org',
      '@type': 'CleaningService',
      name: 'PRIMETOUCH Cleaning & Home Services Ltd.',
      telephone: PHONE,
      email: EMAIL,
      areaServed: { '@type': 'City', name: 'Edmonton', containedInPlace: { '@type': 'AdministrativeArea', name: 'Alberta, Canada' } },
      url: new URL('/', window.location.origin).href,
      sameAs: [
        'https://www.facebook.com/share/1CX9kQwj9g/?mibextid=wwXIfr',
        'https://www.instagram.com/primetouch_cleaning_yyc/',
        'https://www.tiktok.com/@primetouch_cleaningyeg',
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Cleaning and home services',
        itemListElement: [
          'Residential cleaning', 'Deep cleaning', 'Moving services', 'Commercial cleaning',
          'Airbnb and short-term rental cleaning', 'Lawn care', 'Snow removal',
        ].map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name, areaServed: 'Edmonton, Alberta' } })),
      },
    }
    let jsonLd = document.head.querySelector('script[data-primetouch-schema]')
    if (!jsonLd) {
      jsonLd = document.createElement('script')
      jsonLd.type = 'application/ld+json'
      jsonLd.dataset.primetouchSchema = 'true'
      document.head.appendChild(jsonLd)
    }
    jsonLd.textContent = JSON.stringify(business)
  }, [pathname])
  return null
}
