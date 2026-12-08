import { useEffect } from 'react'
import { site } from './data/site'
import { findProject } from './lib/projects'
import { useRoute } from './lib/route'
import { Hero } from './components/Hero'
import { Featured } from './components/Featured'
import { Archive } from './components/Archive'
import { About, Contact, Footer, Nav, Services } from './components/Sections'
import { CaseStudy } from './components/CaseStudy'

function setMeta(title: string, description: string) {
  document.title = title
  document.querySelector('meta[name="description"]')?.setAttribute('content', description)
}

export default function App() {
  const route = useRoute()
  const project = route.page === 'case' ? findProject(route.slug) : undefined

  useEffect(() => {
    if (project) {
      setMeta(`${project.title} · ${site.name}`, project.summary)
      scrollTo({ top: 0 })
    } else {
      setMeta(site.title, site.description)
      const id = route.page === 'home' ? route.section : ''
      // after coming back from a case study, scroll to the requested section
      requestAnimationFrame(() => {
        const el = id ? document.getElementById(id) : null
        if (el) el.scrollIntoView()
        else if (!id) scrollTo({ top: 0 })
      })
    }
  }, [route, project])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      {project ? (
        <CaseStudy p={project} />
      ) : (
        <>
          <Hero />
          <main id="main">
            <Featured />
            <Archive />
            <Services />
            <About />
          </main>
        </>
      )}
      <Contact />
      <Footer />
    </>
  )
}
