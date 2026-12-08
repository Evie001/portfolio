import { useEffect } from 'react'
import type { Project } from '../data/projects'
import { featuredProjects, img } from '../lib/projects'
import { caseHref } from '../lib/route'
import { ProjectVisual, ReviewChip } from './ProjectVisual'

export function CaseStudy({ p }: { p: Project }) {
  const cs = p.caseStudy!
  const idx = featuredProjects.indexOf(p)
  const next = featuredProjects[(idx + 1) % featuredProjects.length]
  const [cover, ...rest] = p.images

  useEffect(() => {
    document.getElementById('case-title')?.focus({ preventScroll: true })
  }, [p.slug])

  return (
    <main id="main" className="case">
      <div className="band case-head">
        <div className="wrap">
          <a className="back" href="#work"><span aria-hidden="true">← </span>All work</a>
          <p className="meta">{p.category} · {p.year} · {p.status}</p>
          <h1 id="case-title" tabIndex={-1}>{p.title}</h1>
          <ReviewChip p={p} />
          <p className="lede">{p.summary}</p>
          <dl className="case-meta">
            <div><dt>Who it helps</dt><dd>{p.forWhom}</dd></div>
            <div><dt>My role</dt><dd>{cs.role}</dd></div>
            <div><dt>Context</dt><dd>{cs.context}</dd></div>
            <div><dt>Tools</dt><dd>{p.tags.join(', ')}</dd></div>
          </dl>
        </div>
      </div>

      {cover && (
        <div className="wrap case-cover">
          {p.parts ? <ProjectVisual p={p} large /> : <img src={img(p, cover.file)} alt={cover.alt} width={1400} height={875} />}
        </div>
      )}

      {p.stats && (
        <div className="wrap">
          <dl className="stats">
            {p.stats.map((s) => <div key={s.label}><dd>{s.value}</dd><dt>{s.label}</dt></div>)}
          </dl>
        </div>
      )}

      <div className="band">
        <div className="wrap case-body">
          <section>
            <h2>The goal</h2>
            <p>{cs.goal}</p>
          </section>
          <section>
            <h2>What I built</h2>
            <ul className="built">{cs.built.map((b) => <li key={b}>{b}</li>)}</ul>
          </section>
          <section className="decision">
            <h2>The key decision</h2>
            <h3>{cs.decision.title}</h3>
            <p>{cs.decision.body}</p>
          </section>
          <section className="result">
            <h2>The result</h2>
            <p>{cs.result}</p>
            {cs.limits && <p className="limits">{cs.limits}</p>}
          </section>
        </div>
      </div>

      {p.parts && (
        <div className="band alt parts">
          <div className="wrap">
            <h2>{p.parts.length === 3 ? 'The three games' : 'The projects'}</h2>
            {p.parts.map((part) => (
              <section key={part.title} className="part" aria-labelledby={`part-${part.title}`}>
                <div className="part-text">
                  <p className="meta">{part.platform} · {part.status}</p>
                  <h3 id={`part-${part.title}`}>{part.title}</h3>
                  <p>{part.summary}</p>
                  <ul className="built">{part.facts.map((f) => <li key={f}>{f}</li>)}</ul>
                  {part.links?.map((l) => <a key={l.url} className="ext" href={l.url} target="_blank" rel="noreferrer">{l.label}</a>)}
                </div>
                <div className={`part-shots n${part.images.length}`}>
                  {part.images.map((i) => (
                    <img key={i.file} src={img(p, i.file)} alt={i.alt} loading="lazy" decoding="async" width={1400} height={875} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      )}

      {rest.length > 0 && !p.parts && (
        <div className="wrap gallery-wrap" aria-label="More screenshots">
          {[rest.filter((i) => !i.portrait), rest.filter((i) => i.portrait)].map((group, gi) =>
            group.length > 0 && (
              <div key={gi} className={gi ? 'gallery tall' : 'gallery'}>
                {group.map((i) => (
                  <figure key={i.file}>
                    <img src={img(p, i.file)} alt={i.alt} loading="lazy" decoding="async" />
                    <figcaption>{i.alt}</figcaption>
                  </figure>
                ))}
              </div>
            ),
          )}
        </div>
      )}

      <div className="band">
        <div className="wrap case-foot">
          <div className="case-links">
            {p.links.map((l) => <a key={l.url} className="btn" href={l.url} target="_blank" rel="noreferrer">{l.label}</a>)}
            <a className="btn primary" href="#contact">Start a project like this</a>
          </div>
          {next && next !== p && (
            <a className="next" href={caseHref(next.slug)}>
              <span>Next case study</span>
              <strong>{next.title} <span aria-hidden="true">→</span></strong>
            </a>
          )}
        </div>
      </div>
    </main>
  )
}
