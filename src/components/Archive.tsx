import { useState } from 'react'
import type { Category } from '../data/projects'
import { visibleProjects } from '../lib/projects'
import { caseHref } from '../lib/route'
import { ProjectVisual, ReviewChip } from './ProjectVisual'

export function Archive() {
  const cats = [...new Set(visibleProjects.map((p) => p.category))] as Category[]
  const [filter, setFilter] = useState<Category | 'All'>('All')
  // Filters only help once there are enough projects to sort through.
  const showFilters = visibleProjects.length >= 4 && cats.length > 1
  const list = visibleProjects.filter((p) => filter === 'All' || p.category === filter)

  return (
    <section className="band alt" id="archive" aria-labelledby="archive-h">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="archive-h">All projects</h2>
          <p>Everything I can show, including experiments and work in progress.</p>
        </div>
        {showFilters && (
          <div className="filters" role="group" aria-label="Filter projects by category">
            {(['All', ...cats] as const).map((c) => (
              <button key={c} type="button" aria-pressed={filter === c} onClick={() => setFilter(c)}>{c}</button>
            ))}
          </div>
        )}
        <ul className="grid" aria-live="polite">
          {list.map((p) => (
            <li key={p.slug} className={`card${p.images.length ? '' : ' no-visual'}`}>
              {p.images.length > 0 && <ProjectVisual p={p} />}
              <div className="card-body">
                <p className="meta">{p.category} · {p.year}</p>
                <h3>{p.caseStudy && p.featured ? <a href={caseHref(p.slug)}>{p.title}</a> : p.title}</h3>
                <div className="chips">
                  <span className={`chip st-${p.status.replace(' ', '-').toLowerCase()}`}>{p.status}</span>
                  <ReviewChip p={p} />
                </div>
                <p>{p.summary}</p>
                <p className="tags">{p.tags.join(' · ')}</p>
                {p.links.map((l) => <a key={l.url} className="ext" href={l.url} target="_blank" rel="noreferrer">{l.label}</a>)}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
