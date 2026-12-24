/* Cảnh đầu trang chủ: Khuê Văn Các bên hồ, cả trời sao quay quanh sao Tử Vi (Bắc Cực) như ảnh phơi sáng lâu.
   Rê chuột hoặc cuộn trang thì trời quay nhanh hơn. Máy bật giảm chuyển động chỉ thấy một khung hình đứng yên. */
import { useEffect, useRef } from 'react'

const TAU = Math.PI * 2
const GOLD = '#ffc928', CREAM = '#fff3d0', NIGHT = '#1d0519', INK = '#12020f'
const COLORS = [CREAM, CREAM, GOLD, GOLD, '#ffb0dc', '#d676b4', '#ff8a5c']
/** Bắc Đẩu, tọa độ thật: [xích kinh (giờ), khoảng cách tới cực (độ)] */
const DAU = [[11.062, 28.25], [11.031, 33.62], [11.897, 36.31], [12.257, 32.97], [12.9, 34.04], [13.399, 35.07], [13.792, 40.69]]
const DAU_LINE = [3, 0, 1, 2, 3, 4, 5, 6]

/** Số ngẫu nhiên cố định, để cảnh lần nào cũng giống nhau */
function seeded(n: number) {
  return () => { n = (n * 16807) % 2147483647; return n / 2147483647 }
}

interface Trail { r: number; a: number; len: number; w: number; alpha: number; color: string }
interface Scene { w: number; h: number; dpr: number; wide: boolean; cx: number; pole: number; ground: number; scale: number; land: HTMLCanvasElement; mirror: HTMLCanvasElement; max: number; long: HTMLCanvasElement; short: HTMLCanvasElement }

/** Mặt hồ soi phần cảnh cao gấp mấy lần chiều sâu của nó */
const SQUASH = 2.5

/** Khuê Văn Các, gốc tọa độ ở giữa chân nền, cao khoảng 440 */
function pavilion(c: CanvasRenderingContext2D) {
  const box = (x: number, y: number, w: number, h: number) => c.fillRect(x, y, w, h)
  const both = (f: () => void) => { f(); c.save(); c.scale(-1, 1); f(); c.restore() }
  // Ánh đèn trong lòng gác, thấy qua giữa các trụ
  const lamp = c.createRadialGradient(0, -70, 4, 0, -90, 135)
  lamp.addColorStop(0, '#ffe08a'); lamp.addColorStop(0.3, '#f2a02c'); lamp.addColorStop(0.65, '#9c3a3a'); lamp.addColorStop(1, '#45123a')
  c.fillStyle = lamp; box(-82, -190, 164, 164)
  c.fillStyle = INK
  box(-170, -12, 340, 12); box(-150, -26, 300, 14)
  both(() => { box(82, -190, 36, 164); box(78, -196, 44, 12); box(78, -38, 44, 12); box(42, -190, 16, 164) })
  box(-130, -206, 260, 16)
  // Lan can
  box(-124, -236, 248, 5)
  for (let x = -122; x <= 120; x += 11) box(x, -234, 3, 30)
  // Tầng gỗ và cửa sổ tròn
  box(-88, -304, 176, 100)
  c.fillStyle = '#c9622e'
  both(() => { for (const x of [50, 60, 70]) box(x, -290, 5, 52) })
  const glow = c.createRadialGradient(0, -262, 30, 0, -262, 86)
  glow.addColorStop(0, 'rgba(255,150,40,.55)'); glow.addColorStop(1, 'rgba(255,150,40,0)')
  c.fillStyle = glow; box(-88, -304, 176, 100)
  c.fillStyle = GOLD
  c.beginPath(); c.arc(0, -262, 36, 0, TAU); c.fill()
  c.strokeStyle = INK; c.lineWidth = 3
  c.beginPath(); c.arc(0, -262, 12, 0, TAU); c.stroke()
  c.beginPath()
  for (let i = 0; i < 16; i++) { const a = (i * TAU) / 16; c.moveTo(12 * Math.cos(a), -262 + 12 * Math.sin(a)); c.lineTo(36 * Math.cos(a), -262 + 36 * Math.sin(a)) }
  c.stroke()
  // Hai lớp mái đao cong
  const roof = (top: number, half: number, eave: number, y: number) => {
    c.beginPath()
    c.moveTo(-half, top); c.lineTo(half, top)
    c.bezierCurveTo(half + 14, top + 30, eave - 38, y - 8, eave, y - 30)
    c.bezierCurveTo(eave - 8, y - 6, eave - 34, y, eave - 70, y)
    c.lineTo(70 - eave, y)
    c.bezierCurveTo(34 - eave, y, 8 - eave, y - 6, -eave, y - 30)
    c.bezierCurveTo(38 - eave, y - 8, -half - 14, top + 30, -half, top)
    c.fillStyle = INK; c.fill()
    c.save(); c.clip()
    c.strokeStyle = '#6b2450'; c.lineWidth = 1.6
    c.beginPath()
    for (let i = -14; i <= 14; i++) { c.moveTo((i / 14) * half, top); c.quadraticCurveTo((i / 14) * (half + 14), top + 26, (i / 14) * (eave - 22), y) }
    c.stroke(); c.restore()
    c.strokeStyle = GOLD; c.lineWidth = 2
    c.beginPath(); c.moveTo(-eave, y - 30); c.bezierCurveTo(8 - eave, y - 6, 34 - eave, y, 70 - eave, y); c.lineTo(eave - 70, y); c.bezierCurveTo(eave - 34, y, eave - 8, y - 6, eave, y - 30); c.stroke()
  }
  roof(-350, 84, 172, -298)
  c.fillStyle = INK; box(-72, -368, 144, 20)
  roof(-416, 58, 142, -362)
  // Bờ nóc, hai đầu cong, mặt nhật ở giữa
  c.fillStyle = INK
  box(-62, -424, 124, 9)
  both(() => { c.beginPath(); c.moveTo(48, -416); c.quadraticCurveTo(70, -418, 74, -442); c.quadraticCurveTo(58, -432, 48, -424); c.fill() })
  c.fillStyle = GOLD; c.beginPath(); c.arc(0, -433, 7, 0, TAU); c.fill()
}

/** Bờ hồ, tường, cây và gác: đứng yên nên nằm ở lớp riêng, vẽ một lần ở độ nét đầy đủ của màn hình */
function drawLand(el: HTMLCanvasElement, s: Omit<Scene, 'land' | 'mirror' | 'max' | 'long' | 'short'>) {
  const dpr = Math.min(window.devicePixelRatio || 1, 3)
  el.width = s.w * dpr; el.height = s.h * dpr
  const c = el.getContext('2d')!, rnd = seeded(77), u = s.scale
  c.scale(dpr, dpr)
  c.beginPath(); c.rect(0, 0, s.w, s.ground); c.clip()
  // Rặng cây xa rồi gần
  for (const [color, high, step] of [['#380d2f', 105, 34], ['#250720', 66, 26]] as const) {
    c.fillStyle = color
    for (let x = -40; x < s.w + 40; x += step * u) {
      const far = Math.min(1, Math.abs(x - s.cx) / (330 * u)), r = (24 + rnd() * 26) * u
      c.beginPath(); c.arc(x, s.ground - high * u * (0.35 + 0.65 * far) * (0.7 + rnd() * 0.5), r, 0, TAU); c.fill()
      c.fillRect(x - r, s.ground - high * u * (0.35 + 0.65 * far) * 0.75, r * 2, high * u)
    }
  }
  // Tường thấp hai bên
  c.fillStyle = INK
  c.fillRect(0, s.ground - 40 * u, s.w, 40 * u)
  c.fillRect(0, s.ground - 47 * u, s.w, 4 * u)
  c.translate(s.cx, s.ground); c.scale(u, u)
  pavilion(c)
}

/** Vẽ sẵn cả trời sao ra một tấm, về sau chỉ việc xoay. len: vệt dài bao nhiêu phần. Đuôi mờ dài, đầu sáng */
function bake(trails: Trail[], max: number, dpr: number, len: number) {
  const el = document.createElement('canvas'), side = Math.min(4096, Math.round(max * 2 * dpr)), k = side / (max * 2)
  el.width = el.height = side
  const c = el.getContext('2d')!
  c.setTransform(k, 0, 0, k, side / 2, side / 2)
  c.lineCap = 'round'
  for (const q of trails) {
    c.strokeStyle = q.color; c.lineWidth = q.w
    c.globalAlpha = q.alpha * 0.42; c.beginPath(); c.arc(0, 0, q.r, q.a, q.a + q.len * len); c.stroke()
    c.globalAlpha = q.alpha; c.beginPath(); c.arc(0, 0, q.r, q.a, q.a + q.len * len * 0.35); c.stroke()
  }
  return el
}

function build(land: HTMLCanvasElement, w: number, h: number, sharp: number): Scene {
  const wide = w >= 1024, dpr = Math.min(window.devicePixelRatio || 1, sharp, Math.sqrt(4.5e6 / (w * h)))
  const cx = w * (wide ? 0.72 : 0.5), ground = Math.round(h * (wide ? 0.85 : 0.88))
  const scale = (h * (wide ? 0.5 : 0.27)) / 440, pole = ground - 440 * scale - h * (wide ? 0.11 : 0.055)
  const max = Math.hypot(Math.max(cx, w - cx), Math.max(pole, ground - pole)), rnd = seeded(2026), trails: Trail[] = []
  for (let r = 13; r < max; r += (wide ? 1.9 : 1.6) * (0.5 + rnd())) {
    const m = rnd() ** 2.2
    trails.push({ r, a: rnd() * TAU, len: 0.4 + rnd() * 1.3, w: 0.7 + m * 2.3, alpha: 0.28 + m * 0.72, color: COLORS[Math.floor(rnd() * COLORS.length)] })
  }
  const base = { w, h, dpr, wide, cx, pole, ground, scale }
  const mirror = document.createElement('canvas')
  mirror.width = Math.round(w * 0.75); mirror.height = Math.round((h - ground) * SQUASH * 0.75)
  drawLand(land, base)
  return { ...base, land, mirror, max, long: bake(trails, max, dpr, 1), short: bake(trails, max, Math.min(dpr, 1), 0.07) }
}

/** open: độ phơi sáng 0 → 1, turn: góc trời đã quay, t: giây (cho sóng nước) */
function paint(c: CanvasRenderingContext2D, s: Scene, open: number, turn: number, t: number) {
  const { w, h, cx, pole, ground, wide, dpr } = s
  c.setTransform(dpr, 0, 0, dpr, 0, 0)
  const sky = c.createRadialGradient(cx, pole, 0, cx, pole, Math.max(w * 0.62, h * 0.8))
  sky.addColorStop(0, '#8a2a6c'); sky.addColorStop(0.28, '#561545'); sky.addColorStop(1, NIGHT)
  c.fillStyle = sky; c.fillRect(0, 0, w, h)

  // Lúc mở trang: sao chấm ngắn chuyển dần thành vệt dài trong khi trời quay nhanh
  c.save(); c.translate(cx, pole); c.rotate(-turn)
  if (open < 1) { c.globalAlpha = 1 - open * open; c.drawImage(s.short, -s.max, -s.max, s.max * 2, s.max * 2) }
  c.globalAlpha = open; c.drawImage(s.long, -s.max, -s.max, s.max * 2, s.max * 2)
  c.restore()

  // Bắc Đẩu
  const unit = (h * (wide ? 0.4 : 0.24)) / 40
  const dau = DAU.map(([ra, d]) => { const a = -(ra * Math.PI) / 12 - turn + 0.9; return [cx + d * unit * Math.cos(a), pole + d * unit * Math.sin(a)] })
  c.strokeStyle = GOLD; c.lineWidth = wide ? 2 : 1.4; c.globalAlpha = open
  c.beginPath(); DAU_LINE.forEach((i, k) => (k ? c.lineTo(dau[i][0], dau[i][1]) : c.moveTo(dau[i][0], dau[i][1]))); c.stroke()
  for (const [x, y] of dau) {
    c.fillStyle = NIGHT; c.beginPath(); c.arc(x, y, wide ? 9 : 6, 0, TAU); c.fill()
    c.fillStyle = GOLD; c.beginPath(); c.arc(x, y, wide ? 6 : 4, 0, TAU); c.fill()
  }
  // Làm dịu phần trời sau chữ
  c.globalAlpha = 1
  const veil = wide ? c.createLinearGradient(0, 0, w * 0.56, 0) : c.createLinearGradient(0, 0, 0, pole)
  veil.addColorStop(0, 'rgba(29,5,25,.9)'); veil.addColorStop(wide ? 0.55 : 0.72, 'rgba(29,5,25,.72)'); veil.addColorStop(1, 'rgba(29,5,25,0)')
  c.fillStyle = veil; c.fillRect(0, 0, w, ground)

  // Sao Tử Vi ở tâm
  const k = (wide ? 30 : 19) * (0.35 + 0.65 * open) * (1 + Math.sin(t * 1.7) * 0.06)
  c.globalAlpha = 1
  const halo = c.createRadialGradient(cx, pole, 0, cx, pole, k * 2.6)
  halo.addColorStop(0, 'rgba(255,220,120,.75)'); halo.addColorStop(1, 'rgba(255,201,40,0)')
  c.fillStyle = halo; c.beginPath(); c.arc(cx, pole, k * 2.6, 0, TAU); c.fill()
  c.fillStyle = '#fffbea'; c.beginPath()
  for (let i = 0; i < 8; i++) { const r = i % 2 ? k * 0.17 : k * (i % 4 ? 0.72 : 1), a = (i * TAU) / 8 - TAU / 4; c.lineTo(cx + r * Math.cos(a), pole + r * Math.sin(a)) }
  c.fill()

  // Mặt hồ: lật ngược cảnh trên bờ thành từng dải, dao động theo sóng
  // Chép một lần ra tấm phụ rồi mới cắt dải: cắt thẳng từ chính canvas đang vẽ thì rất chậm
  const deep = h - ground, step = 2, m = s.mirror, high = deep * SQUASH, mc = m.getContext('2d')!
  mc.drawImage(c.canvas, 0, (ground - high) * dpr, w * dpr, high * dpr, 0, 0, m.width, m.height)
  const ld = s.land.width / w
  mc.drawImage(s.land, 0, (ground - high) * ld, w * ld, high * ld, 0, 0, m.width, m.height)
  for (let i = 0; i < deep; i += step) {
    const sway = Math.sin(i * 0.2 - t * 1.7) * (0.6 + i * 0.035) + Math.sin(i * 0.07 + t) * (i * 0.03)
    const cut = (step / deep) * m.height
    c.drawImage(m, 0, Math.max(0, m.height - (i / deep) * m.height - cut), m.width, cut, sway - 10, ground + i, w + 20, step + 0.5)
  }
  const water = c.createLinearGradient(0, ground, 0, h)
  water.addColorStop(0, 'rgba(29,5,25,.25)'); water.addColorStop(1, 'rgba(29,5,25,.8)')
  c.fillStyle = water; c.fillRect(0, ground, w, deep)
  // Ánh đèn và ánh sao rơi thành vệt trên nước
  c.fillStyle = GOLD
  for (let i = 5; i < deep; i += 7) {
    const half = (26 + 26 * Math.sin(i * 1.7 + t * 1.3)) * s.scale * (1 + i / deep) + 3
    c.globalAlpha = 0.5 * (1 - i / deep); c.fillRect(cx - half + Math.sin(i + t * 1.6) * 5, ground + i, half * 2, 1.6)
  }
  c.globalAlpha = 0.6; c.fillRect(0, ground, w, 1.5); c.globalAlpha = 1
}

export function NightSky({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null), land = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const el = ref.current!, c = el.getContext('2d')!, still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let scene: Scene | undefined, raf = 0, last = 0, t = 0, turn = 0, push = 0, px: number | null = null, sy = window.scrollY, sharp = 1.5, slow = 0
    const draw = () => { if (scene) paint(c, scene, still ? 1 : 1 - (1 - Math.min(1, t / 3.6)) ** 3, turn, t) }
    const frame = (now: number) => {
      const gap = now - last, dt = Math.min(0.05, gap / 1000)
      // Máy không theo kịp thì giảm độ nét từng nấc
      slow = t > 4 && gap > 24 && gap < 400 ? slow + 1 : Math.max(0, slow - 0.5)
      if (slow > 20 && sharp > 1) { sharp = Math.max(1, Math.min(sharp, window.devicePixelRatio || 1) - 0.5); slow = 0; resize() }
      last = now; t += Math.min(0.25, gap / 1000)
      // Lúc mở trang trời quay nhanh rồi chậm dần
      turn += dt * (0.022 + 0.5 * Math.max(0, 1 - t / 3.6) ** 2 + push)
      push *= Math.exp(-dt * 1.8)
      draw(); raf = requestAnimationFrame(frame)
    }
    const stop = () => { cancelAnimationFrame(raf); raf = 0 }
    const start = () => { if (!still && !raf) { last = performance.now(); raf = requestAnimationFrame(frame) } }
    const stir = (d: number) => { push = Math.min(0.55, push + Math.abs(d) * 0.0005) }
    const onMove = (e: PointerEvent) => { if (e.pointerType !== 'mouse') return; if (px !== null) stir(e.clientX - px); px = e.clientX }
    const onScroll = () => { stir((window.scrollY - sy) * 1.5); sy = window.scrollY }

    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight
      if (!w || !h) return
      scene = build(land.current!, w, h, sharp)
      el.width = Math.round(w * scene.dpr); el.height = Math.round(h * scene.dpr)
      draw()
    }
    const size = new ResizeObserver(resize)
    // Ra khỏi màn hình thì ngừng vẽ
    const seen = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()))
    size.observe(el); seen.observe(el)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { stop(); size.disconnect(); seen.disconnect(); window.removeEventListener('pointermove', onMove); window.removeEventListener('scroll', onScroll) }
  }, [])
  return <div aria-hidden className={className}><canvas ref={ref} className="absolute inset-0 size-full" /><canvas ref={land} className="absolute inset-0 size-full" /></div>
}
