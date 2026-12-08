// The 3D gallery in the hero: a few project frames floating in space, lit
// from the side, leaning slightly toward the pointer. Loaded on its own
// (dynamic import) so text and navigation never wait for it.
import {
  ACESFilmicToneMapping, AmbientLight, BoxGeometry, CanvasTexture, Color, DirectionalLight, Group,
  Mesh, MeshStandardMaterial, PerspectiveCamera, PointLight, SRGBColorSpace, Scene, Texture,
  TextureLoader, WebGLRenderer,
} from 'three'

export interface Frame {
  src?: string // image URL; when missing, a text card is drawn
  title: string
  label: string
  stat?: string
}

const LAYOUT = [
  { x: -0.78, y: 0.36, z: 0.3, ry: 0.32, rx: -0.03, s: 1.12 },
  { x: 1.08, y: 0.92, z: -0.9, ry: -0.28, rx: 0.03, s: 0.95 },
  { x: 0.86, y: -0.74, z: 0.6, ry: -0.2, rx: -0.04, s: 0.84 },
  { x: -1.12, y: -1.06, z: -0.5, ry: 0.26, rx: 0.05, s: 0.7 },
]

function textCard(f: Frame, accent: string): Texture {
  const c = document.createElement('canvas')
  c.width = 1024
  c.height = 640
  const g = c.getContext('2d')!
  const grad = g.createLinearGradient(0, 0, 1024, 640)
  grad.addColorStop(0, '#1b1f2a')
  grad.addColorStop(1, '#10131a')
  g.fillStyle = grad
  g.fillRect(0, 0, 1024, 640)
  g.fillStyle = accent
  g.fillRect(64, 72, 56, 6)
  g.fillStyle = '#9aa1b2'
  g.font = '500 32px Inter, sans-serif'
  g.fillText(f.label, 64, 140)
  g.fillStyle = '#eef0f4'
  g.font = '600 64px "Space Grotesk", sans-serif'
  const words = f.title.split(' ')
  let line = ''
  let y = 230
  for (const w of words) {
    if (g.measureText(line + w).width > 880) {
      g.fillText(line.trim(), 64, y)
      line = ''
      y += 74
    }
    line += w + ' '
  }
  g.fillText(line.trim(), 64, y)
  if (f.stat) {
    g.fillStyle = accent
    g.font = '600 96px "Space Grotesk", sans-serif'
    g.fillText(f.stat, 64, 560)
  }
  const t = new CanvasTexture(c)
  t.colorSpace = SRGBColorSpace
  return t
}

export function mountHeroScene(
  host: HTMLElement,
  frames: Frame[],
  accent: string,
  onReady: () => void,
): () => void {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  renderer.outputColorSpace = SRGBColorSpace
  renderer.toneMapping = ACESFilmicToneMapping
  renderer.domElement.setAttribute('aria-hidden', 'true')
  host.appendChild(renderer.domElement)

  const scene = new Scene()
  const camera = new PerspectiveCamera(32, 1, 0.1, 50)
  camera.position.set(0, 0, 6.4)

  scene.add(new AmbientLight(0xffffff, 1.3))
  const key = new DirectionalLight(0xffffff, 1.6)
  key.position.set(-3, 3, 5)
  scene.add(key)
  const glow = new PointLight(new Color(accent), 18, 9, 1.6)
  glow.position.set(0.4, -0.2, 1.4)
  scene.add(glow)

  const group = new Group()
  scene.add(group)
  const loader = new TextureLoader()
  const disposables: { dispose: () => void }[] = []
  const edge = new MeshStandardMaterial({ color: 0x1a1d26, roughness: 0.5, metalness: 0.3 })
  disposables.push(edge)
  let pending = 0
  const meshes: Mesh[] = []

  frames.slice(0, LAYOUT.length).forEach((f, i) => {
    const L = LAYOUT[i]
    const w = 2.3 * L.s
    const h = w / 1.6
    const geo = new BoxGeometry(w, h, 0.05)
    const face = new MeshStandardMaterial({ color: 0xffffff, roughness: 0.55, metalness: 0.05 })
    disposables.push(geo, face)
    if (f.src) {
      pending++
      loader.load(f.src, (t) => {
        t.colorSpace = SRGBColorSpace
        // cover-fit the image to the frame
        const img = t.image as HTMLImageElement
        const ia = img.width / img.height
        const fa = w / h
        if (ia > fa) { t.repeat.set(fa / ia, 1); t.offset.set((1 - fa / ia) / 2, 0) }
        else { t.repeat.set(1, ia / fa); t.offset.set(0, 1 - ia / fa) }
        face.map = t
        face.needsUpdate = true
        disposables.push(t)
        if (--pending === 0) onReady()
      }, undefined, () => { if (--pending === 0) onReady() })
    } else {
      const t = textCard(f, accent)
      face.map = t
      disposables.push(t)
    }
    const m = new Mesh(geo, [edge, edge, edge, edge, face, edge])
    m.position.set(L.x, L.y, L.z)
    m.rotation.set(L.rx, L.ry, 0)
    m.userData.base = { ...L }
    group.add(m)
    meshes.push(m)
  })
  if (pending === 0) queueMicrotask(onReady)

  let tx = 0
  let ty = 0
  const onMove = (e: PointerEvent) => {
    tx = (e.clientX / innerWidth) * 2 - 1
    ty = (e.clientY / innerHeight) * 2 - 1
  }
  addEventListener('pointermove', onMove, { passive: true })

  const resize = () => {
    const { clientWidth: W, clientHeight: H } = host
    if (!W || !H) return
    renderer.setSize(W, H, false)
    camera.aspect = W / H
    camera.position.z = W / H < 1.1 ? 7.4 : 6.4
    camera.updateProjectionMatrix()
  }
  const ro = new ResizeObserver(resize)
  ro.observe(host)
  resize()

  let visible = true
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
  io.observe(host)

  let raf = 0
  const start = performance.now()
  const tick = (now: number) => {
    raf = requestAnimationFrame(tick)
    if (!visible || document.hidden) return
    const t = (now - start) / 1000
    group.rotation.y += (tx * 0.2 - group.rotation.y) * 0.05
    group.rotation.x += (ty * 0.1 - group.rotation.x) * 0.05
    meshes.forEach((m, i) => {
      const b = m.userData.base
      m.position.y = b.y + Math.sin(t * 0.6 + i * 1.7) * 0.05
      m.rotation.z = Math.sin(t * 0.4 + i) * 0.012
    })
    renderer.render(scene, camera)
  }
  raf = requestAnimationFrame(tick)

  return () => {
    cancelAnimationFrame(raf)
    removeEventListener('pointermove', onMove)
    ro.disconnect()
    io.disconnect()
    disposables.forEach((d) => d.dispose())
    renderer.dispose()
    renderer.domElement.remove()
  }
}
