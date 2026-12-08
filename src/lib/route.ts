import { useEffect, useState } from 'react'

// Routing uses the page hash so the site works on any static host, from a
// folder, or inside a preview frame: #case-<slug> opens a case study, any
// other hash is a section of the homepage.
export type Route = { page: 'home'; section: string } | { page: 'case'; slug: string }

const read = (): Route => {
  const h = decodeURIComponent(location.hash.slice(1))
  return h.startsWith('case-') ? { page: 'case', slug: h.slice(5) } : { page: 'home', section: h }
}

export function useRoute(): Route {
  const [route, setRoute] = useState(read)
  useEffect(() => {
    const on = () => setRoute(read())
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [])
  return route
}

export const caseHref = (slug: string) => `#case-${slug}`
