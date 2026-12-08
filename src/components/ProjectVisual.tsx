import type { Project } from '../data/projects'
import { img } from '../lib/projects'

// The project's cover image, or a clean text card when there is no visual.
export function ProjectVisual({ p, large = false }: { p: Project; large?: boolean }) {
  const cover = p.images.find((i) => !i.portrait)
  // A group of projects (the games) shows one picture from each, side by side.
  if (large && p.parts && p.images.length >= 3) {
    return (
      <div className="visual collage">
        {p.images.slice(0, 3).map((i) => (
          <img key={i.file} src={img(p, i.file, true)} alt={i.alt} width={700} height={438} loading="lazy" decoding="async" />
        ))}
      </div>
    )
  }
  if (cover) {
    return (
      <img
        className="visual"
        src={img(p, cover.file, !large)}
        srcSet={`${img(p, cover.file, true)} 700w, ${img(p, cover.file)} 1400w`}
        sizes={large ? '(min-width: 900px) 60vw, 100vw' : '(min-width: 900px) 33vw, 100vw'}
        alt={cover.alt}
        width={1400}
        height={875}
        loading="lazy"
        decoding="async"
      />
    )
  }
  // No screenshot: a clean text-led card built from the project's key figures.
  return (
    <div className="visual text-card" role="img" aria-label={`${p.title}: key figures`}>
      <span>{p.category} · no screenshots yet</span>
      {(p.stats ?? []).slice(0, 3).map((s) => (
        <b key={s.label}>{s.value} <small>{s.label}</small></b>
      ))}
      {!p.stats?.length && <strong>{p.title}</strong>}
    </div>
  )
}

export function ReviewChip({ p }: { p: Project }) {
  return p.approved ? null : <span className="chip review">Preview only: awaiting your approval</span>
}
