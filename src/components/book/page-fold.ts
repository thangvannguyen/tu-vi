/* Tờ giấy đang lật. Góc tờ giấy C được kéo tới điểm P; nếp gấp là đường trung trực của CP:
   phần giấy phía C lật sang, để lộ mặt sau, phần còn lại nằm yên.
   Gốc tọa độ ở đầu gáy sách, trang phải là x từ 0 → w, trang trái là x từ -w → 0.
   Tờ giấy luôn nằm giữa hai lượt mở liền nhau: a (trước) và b (sau). P = w là chưa lật, P = -w là đã lật xong,
   nên lật ngược chỉ là chạy P theo chiều ngược lại. */

export interface PageBox {
  /** số trang nhìn thấy cùng lúc */
  cols: 1 | 2
  /** khổ một trang */
  w: number; h: number
  /** lề và cột chữ trong trang */
  outer: number; inner: number; top: number; bottom: number
  colW: number; gap: number
  /** điện thoại: trang giấy phủ kín màn hình */
  bare: boolean
}
/** Một lượt mở sách: chữ lấy từ flow, bắt đầu ở cột col */
export interface Opening { flow: HTMLElement; col: number; columns: number; heads: [left: string, right: string]; /** chân trang cuối bài trên điện thoại */ tail: string }
export interface Pt { x: number; y: number }

const BLEED = 12
const el = (cls: string, parent?: HTMLElement) => {
  const d = document.createElement('div')
  d.className = cls
  parent?.append(d)
  return d
}

/** Bản sao tĩnh của phần chữ, giữ chỗ đang cuộn bên trong hình */
export function copyFlow(src: HTMLElement) {
  const c = src.cloneNode(true) as HTMLElement
  const from = src.querySelectorAll('.book-figure'), to = c.querySelectorAll<HTMLElement>('.book-figure')
  from.forEach((f, i) => { if (f.scrollTop) to[i].dataset.top = String(f.scrollTop) })
  return c
}

/** Dựng một mặt giấy, giống hệt trang thật do BookPages vẽ */
function face(o: Opening, right: boolean, g: PageBox) {
  const n = o.col + (right && g.cols === 2 ? 1 : 0), side = right || g.cols === 1 ? 'right' : 'left'
  const p = el(`bk-page bk-${side}`)
  p.style.cssText = `width:${g.w}px;height:${g.h}px`
  if (n >= o.columns) return p
  if (g.cols === 2) {
    el('bk-head', p).textContent = o.heads[right ? 1 : 0]
    el('bk-folio', p).textContent = String(n + 1)
  }
  if (g.bare) {
    const foot = el('bk-foot', p)
    foot.style.paddingInline = `${g.outer}px`
    for (const t of [n === o.columns - 1 ? o.tail : o.heads[1], `${n + 1}/${o.columns}`]) foot.append(Object.assign(document.createElement('span'), { textContent: t }))
  }
  const win = el('bk-window', p)
  win.style.cssText = `left:${(side === 'left' ? g.outer : g.inner) - BLEED}px;top:${g.top}px;bottom:${g.bottom}px;width:${g.colW + BLEED * 2}px`
  const c = copyFlow(o.flow)
  c.style.width = `${g.cols * g.colW + (g.cols - 1) * g.gap}px`
  c.style.transform = `translateX(${BLEED - n * (g.colW + g.gap)}px)`
  win.append(c)
  return p
}

/** Phần của đa giác nằm về một phía của đường qua m, vuông góc với n */
function clip(poly: Pt[], m: Pt, n: Pt, sign: 1 | -1) {
  const d = (p: Pt) => sign * ((p.x - m.x) * n.x + (p.y - m.y) * n.y), out: string[] = []
  const put = (p: Pt) => out.push(`${p.x.toFixed(2)}px ${p.y.toFixed(2)}px`)
  poly.forEach((p, i) => {
    const q = poly[(i + 1) % poly.length], a = d(p), b = d(q)
    if (a >= 0) put(p)
    if ((a > 0 && b < 0) || (a < 0 && b > 0)) { const t = a / (a - b); put({ x: p.x + (q.x - p.x) * t, y: p.y + (q.y - p.y) * t }) }
  })
  return out.length > 2 ? `polygon(${out.join(',')})` : 'polygon(0 0,0 0,0 0)'
}
const rect = (x0: number, y0: number, x1: number, y1: number): Pt[] => [{ x: x0, y: y0 }, { x: x1, y: y0 }, { x: x1, y: y1 }, { x: x0, y: y1 }]

export class PageFold {
  /** góc giấy đang ở đâu */
  p: Pt
  private root: HTMLElement
  private front: HTMLElement
  private over: HTMLElement
  private back: HTMLElement
  private curl: HTMLElement
  private shade: HTMLElement
  private cast: HTMLElement
  private g: PageBox
  /** góc giấy được cầm: trên (0) hay dưới (h) */
  readonly cy: number

  /** live: lượt mở nào đang do trang thật bên dưới hiển thị, khỏi phải sao lại */
  constructor(host: HTMLElement, g: PageBox, a: Opening, b: Opening, live: 'a' | 'b', cy: number) {
    this.g = g
    this.cy = cy
    const root = this.root = el('bk-scene')
    root.inert = true
    root.setAttribute('aria-hidden', 'true')
    root.style.cssText = `left:${g.cols === 2 ? g.w : 0}px;width:${g.w}px;height:${g.h}px`
    if (g.cols === 1) root.style.clipPath = 'inset(-300px -300px -300px 0)'
    if (live === 'a') root.append(face(b, true, g))
    else if (g.cols === 2) {
      const left = face(a, false, g)
      left.style.left = `${-g.w}px`
      root.append(left)
    }
    this.shade = el('bk-layer', root)
    this.cast = el('bk-cast', this.shade)
    this.front = el('bk-layer', root)
    this.front.append(face(a, true, g))
    this.over = el('bk-layer', root)
    this.back = el('bk-back', this.over)
    this.back.style.cssText = `width:${g.w}px;height:${g.h}px`
    if (g.cols === 2) this.back.append(face(b, false, g))
    this.curl = el('bk-curl', el('bk-curl-box', this.back))
    this.p = { x: live === 'a' ? g.w : -g.w, y: cy }
    this.move(this.p)
    host.append(root)
    root.querySelectorAll<HTMLElement>('[data-top]').forEach((f) => { f.scrollTop = Number(f.dataset.top) })
  }

  move(to: Pt) {
    const { w, h } = this.g, c = { x: w, y: this.cy }
    // Giấy dính ở gáy: P không được xa đầu gáy, chân gáy hơn chính góc giấy
    const p = { ...to }
    for (let i = 0; i < 3; i++) {
      for (const sy of [h - this.cy, this.cy]) {
        const r = Math.hypot(w, this.cy - sy), dx = p.x, dy = p.y - sy, d = Math.hypot(dx, dy)
        if (d > r) { p.x = (dx * r) / d; p.y = sy + (dy * r) / d }
      }
    }
    this.p = p
    let dx = c.x - p.x
    const dy = c.y - p.y
    if (Math.hypot(dx, dy) < 0.5) dx = 0.5
    const len = Math.hypot(dx, dy), n = { x: dx / len, y: dy / len }, m = { x: c.x - dx / 2, y: c.y - dy / 2 }
    const page = rect(0, 0, w, h)
    this.front.style.clipPath = clip(page, m, n, -1)
    this.shade.style.clipPath = clip(page, m, n, 1)
    this.over.style.clipPath = clip(rect(-w - 300, -300, w + 300, h + 300), m, n, -1)
    // Phản chiếu qua nếp gấp; mặt sau vốn đã ngược nên hợp lại thành một phép xoay
    const a11 = 1 - 2 * n.x * n.x, a12 = -2 * n.x * n.y, a22 = 1 - 2 * n.y * n.y, k = 2 * (m.x * n.x + m.y * n.y)
    this.back.style.transform = `matrix(${-a11},${-a12},${a12},${a22},${a11 * w + k * n.x},${a12 * w + k * n.y})`
    // Giấy cong ở nếp gấp: bóng hai bên, nhạt dần khi tờ giấy nằm xuống
    const t = Math.min(1, Math.max(0, (w - p.x) / (2 * w))), lift = Math.sqrt(Math.sin(Math.PI * t))
    const strip = (e: HTMLElement, x: number, y: number, ang: number, size: number) => {
      e.style.transform = `translate(${x}px,${y}px) rotate(${ang}rad) translateY(-50%) scaleX(${size / 100})`
      e.style.opacity = String(lift)
    }
    strip(this.cast, m.x, m.y, Math.atan2(n.y, n.x), Math.min(w * 0.22, len * 0.3))
    strip(this.curl, w - m.x, m.y, Math.atan2(n.y, -n.x), Math.min(w * 0.45, len * 0.5))
    this.back.style.setProperty('--lift', lift.toFixed(3))
  }

  destroy() { this.root.remove() }
}
