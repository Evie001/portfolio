import { featuredProjects } from '../lib/projects'
import { caseHref } from '../lib/route'
import { ProjectVisual, ReviewChip } from './ProjectVisual'

export function Featured() {
  return (
    <section className="band" id="work" aria-labelledby="work-h">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="work-h">Selected work</h2>
          <p>Each project below has a short case study: the goal, what I built, the decision that mattered and how it turned out.</p>
        </div>
        <div className="featured">
          {featuredProjects.map((p, i) => (
            <article key={p.slug} className={`feat${i === 0 ? ' lead' : ''}`}>
              <a className="feat-media" href={caseHref(p.slug)} tabIndex={-1} aria-hidden="true">
                <ProjectVisual p={p} large={i === 0} />
              </a>
              <div className="feat-body">
                <p className="meta">{p.category} · {p.year} · {p.status}</p>
                <h3><a href={caseHref(p.slug)}>{p.title}</a></h3>
                <ReviewChip p={p} />
                <p>{p.summary}</p>
                {p.stats && p.images.length > 0 && (
                  <dl className="mini-stats">
                    {p.stats.slice(0, 3).map((s) => (
                      <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>
                    ))}
                  </dl>
                )}
                <a className="more" href={caseHref(p.slug)}>Read the case study<span aria-hidden="true"> →</span></a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
