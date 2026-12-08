import { site } from '../data/site'
import { projects } from '../data/projects'
import { visibleProjects } from '../lib/projects'
import { caseHref } from '../lib/route'

export function Services() {
  return (
    <section className="band" id="services" aria-labelledby="services-h">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="services-h">What you can hire me for</h2>
          <p>Three kinds of work I’ve already done from start to finish. Each one is backed by a project you can look at.</p>
        </div>
        <div className="services">
          {site.services.map((s) => {
            const proof = projects.find((p) => p.slug === s.proof)
            const shown = proof && visibleProjects.includes(proof)
            return (
              <article key={s.title} className="svc">
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                <ul>{s.deliverables.map((d) => <li key={d}>{d}</li>)}</ul>
                {shown && <a className="more" href={caseHref(proof.slug)}>See it in {proof.title}<span aria-hidden="true"> →</span></a>}
              </article>
            )
          })}
        </div>
        <ol className="process" aria-label="How we would work together">
          {site.process.map((s) => (
            <li key={s.title}><h3>{s.title}</h3><p>{s.body}</p></li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function About() {
  return (
    <section className="band alt" id="about" aria-labelledby="about-h">
      <div className="wrap about">
        <div>
          <h2 id="about-h">About me</h2>
          {site.about.paragraphs.map((t) => <p key={t}>{t}</p>)}
        </div>
        <dl className="facts">
          {site.about.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
        </dl>
      </div>
    </section>
  )
}

export function Contact() {
  const c = site.contact
  const digits = c.phone.replace(/[^\d]/g, '')
  const social = [
    { label: 'LinkedIn', url: c.linkedin },
    { label: 'GitHub', url: c.github },
    { label: 'Instagram', url: c.instagram },
    ...c.other,
  ].filter((l) => l.url)
  return (
    <section className="band contact" id="contact" aria-labelledby="contact-h">
      <div className="wrap contact-inner">
        <div>
          <h2 id="contact-h">Let’s build your project</h2>
          <p>{c.invitation}</p>
        </div>
        <div className="contact-list">
          {c.email && (
            <a className="channel main" href={`mailto:${c.email}`}>
              <span>Email</span><strong>{c.email}</strong>
            </a>
          )}
          {c.phone && c.whatsapp && (
            <a className="channel" href={`https://wa.me/${digits}`} target="_blank" rel="noreferrer">
              <span>WhatsApp</span><strong>{c.phone}</strong>
            </a>
          )}
          {c.phone && (
            <a className="channel" href={`tel:+${digits}`}>
              <span>Phone</span><strong>{c.phone}</strong>
            </a>
          )}
          {c.bookingUrl && (
            <a className="channel" href={c.bookingUrl} target="_blank" rel="noreferrer">
              <span>Book a call</span><strong>Pick a time</strong>
            </a>
          )}
          <div className="social">
            {social.map((o) => <a key={o.url} className="btn" href={o.url} target="_blank" rel="noreferrer">{o.label}</a>)}
          </div>
        </div>
      </div>
    </section>
  )
}

export function Nav() {
  return (
    <nav className="nav" aria-label="Main">
      <div className="wrap nav-inner">
        <a className="logo" href="#top">{site.name}</a>
        <div className="links">
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a className="btn small primary" href="#contact">Let’s talk</a>
        </div>
      </div>
    </nav>
  )
}

const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <span>{site.name} · {site.role}</span>
        <span>© {YEAR}</span>
      </div>
    </footer>
  )
}
