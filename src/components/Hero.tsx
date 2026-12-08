import { useEffect, useRef, useState } from 'react'
import { site } from '../data/site'
import { featuredProjects, img } from '../lib/projects'
import { hasWebGL, prefersReducedMotion } from '../lib/motion'
import type { Frame } from './heroScene'

const ACCENT = '#ffb547'

// Up to four frames: each featured project's cover, then extra screenshots.
function pickFrames(): (Frame & { alt: string })[] {
  const out: (Frame & { alt: string })[] = []
  for (const p of featuredProjects) {
    const cover = p.images.find((i) => !i.portrait)
    out.push({
      src: cover ? img(p, cover.file) : undefined,
      alt: cover?.alt ?? '',
      title: p.title,
      label: p.category,
    })
  }
  for (const p of featuredProjects) {
    for (const i of p.images.filter((i) => !i.portrait).slice(1, 2)) {
      if (out.length < 4) out.push({ src: img(p, i.file), alt: i.alt, title: p.title, label: p.category })
    }
  }
  // put frames with real images first so the largest frame is never a text card
  return out.sort((a, b) => Number(!!b.src) - Number(!!a.src)).slice(0, 4)
}

export function Hero() {
  const frames = pickFrames()
  const host = useRef<HTMLDivElement>(null)
  const [live, setLive] = useState(false)

  useEffect(() => {
    const wide = matchMedia('(min-width: 760px)').matches
    if (!host.current || !wide || prefersReducedMotion() || !hasWebGL()) return
    let cleanup: (() => void) | undefined
    let cancelled = false
    import('./heroScene').then(({ mountHeroScene }) => {
      if (cancelled || !host.current) return
      cleanup = mountHeroScene(host.current, frames, ACCENT, () => setLive(true))
    }).catch(() => { /* keep the static gallery */ })
    return () => { cancelled = true; cleanup?.() }
    // frames come from static data
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <header className="hero" id="top">
      <div className="hero-copy">
        <p className="hero-name">{site.name} <span>· {site.role}</span></p>
        <h1>{site.hero.headline}</h1>
        <p className="lede">{site.hero.intro}</p>
        <div className="cta">
          <a className="btn primary" href="#work">View my work</a>
          <a className="btn" href="#contact">Let’s talk</a>
        </div>
      </div>
      <div className={`hero-gallery${live ? ' is-live' : ''}`}>
        <div className="static-gallery" aria-hidden={live}>
          {frames.map((f, i) => (
            <figure key={i} className={`sf sf${i}`}>
              {f.src ? (
                <img src={f.src.replace('.webp', '-sm.webp')} alt={f.alt} width={700} height={438} />
              ) : (
                <div className="text-card">
                  <span>{f.label}</span>
                  <strong>{f.title}</strong>
                  {f.stat && <b>{f.stat}</b>}
                </div>
              )}
            </figure>
          ))}
        </div>
        <div className="scene" ref={host} />
      </div>
    </header>
  )
}
