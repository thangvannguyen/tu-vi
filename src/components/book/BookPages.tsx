/* Một bài dàn thành trang sách. Nội dung chảy qua các cột CSS, mỗi cột là một trang
   (1 trang trên màn hình hẹp, 2 trang đối nhau trên màn hình rộng).
   Khi lật, PageFold phủ một tờ giấy lên trên; trang thật bên dưới chỉ đổi chỗ khi tờ giấy đã nằm xuống. */
import { useCallback, useEffect, useImperativeHandle, useLayoutEffect, useMemo, useRef, useState, type ReactNode, type Ref } from 'react'
import { flushSync } from 'react-dom'
import { cn } from '@/lib/utils'
import { copyFlow, PageFold, type Opening, type PageBox, type Pt } from './page-fold'

/** page, pages: tính theo lượt mở; first, last, total: số trang giấy */
export interface PagesInfo { page: number; pages: number; at: number; first: number; last: number; total: number }
export interface PagesHandle { turn: (d: 1 | -1) => void; go: (page: number) => void }
/** Lượt mở của bài vừa rời đi, để lật tiếp sang bài này */
export interface Leaving { d: 1 | -1; from: Opening; box: PageBox }

interface Props {
  ref?: Ref<PagesHandle>
  /** chỗ mở ra: 0 → 1, 1 là trang cuối */
  startAt: number
  fontPx: number
  /** dòng đầu trang trái, trang phải */
  heads: [string, string]
  /** chân trang cuối bài trên điện thoại: lật tiếp thì tới đâu */
  tail: string
  /** điện thoại: một trang phủ kín màn hình, dàn chữ chặt hơn */
  phone: boolean
  /** bảng điều khiển đang mở: trang sách thu nhỏ thành tấm thẻ (chỉ trên điện thoại) */
  lifted: boolean
  /** chạm giữa trang */
  onTap: () => void
  /** vuốt dọc trên trang: 1 là vuốt lên, -1 là vuốt xuống */
  onPull: (d: 1 | -1) => void
  /** màu bìa, ló ra quanh ruột sách */
  cover: string
  /** đã đọc bao nhiêu phần cuốn sách (0 → 1): chia độ dày hai bên */
  depth: number
  takeLeaving: () => Leaving | null
  onInfo: (i: PagesInfo) => void
  /** lật quá trang đầu hoặc trang cuối */
  onEdge: (d: 1 | -1, leaving: Leaving) => void
  children: ReactNode
}
interface Turning { fold: PageFold; d: 1 | -1; to: number | null; landing: boolean; raf: number }

const TAP_IGNORE = 'a, button, input, select, textarea, label, summary, [role="button"]'
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)
const easeOut = (t: number) => 1 - (1 - t) ** 3
/** Phần tử cuộn được nằm giữa chỗ chạm và trang sách, theo chiều đang vuốt */
function innerScroller(t: EventTarget | null, root: Element, axis: 'x' | 'y') {
  for (let el = t as Element | null; el && el !== root; el = el.parentElement) {
    if (el.classList.contains('bk-view')) return false
    const over = axis === 'x' ? el.scrollWidth - el.clientWidth : el.scrollHeight - el.clientHeight
    if (over > 2 && /auto|scroll/.test(getComputedStyle(el)[axis === 'x' ? 'overflowX' : 'overflowY'])) return true
  }
  return false
}

/** Dàn hình như sách in: hình thiếu chỗ một ít thì thu nhỏ cho vừa, khỏi để trang trước trống hay phải cuộn trong hình */
function fitFigures(flow: HTMLElement, pageH: number, step: number, phone: boolean) {
  const base = phone ? 0.86 : 1, MIN_ZOOM = phone ? 0.66 : 0.72
  const figs = [...flow.querySelectorAll<HTMLElement>('.book-figure')]
  figs.forEach((f) => { f.style.zoom = phone ? String(base) : '' })
  const at = flow.getBoundingClientRect()
  const colOf = (r: DOMRect) => Math.floor((r.left - at.left + 2) / step)
  for (const inner of figs) {
    if (inner.scrollHeight > inner.clientHeight + 2) {
      const k = (inner.clientHeight / inner.scrollHeight) * 0.99 * base
      if (k >= MIN_ZOOM) inner.style.zoom = String(k)
    }
    const fig = inner.closest('figure')
    if (!fig) continue
    // Tiêu đề ngay trên hình đi cùng hình sang trang sau: tính cả phần đó
    let head: Element = fig
    while (head.previousElementSibling && /^H[23]$/.test(head.previousElementSibling.tagName)) head = head.previousElementSibling
    const top = head.getBoundingClientRect(), before = [...(head.previousElementSibling?.getClientRects() ?? [])].at(-1)
    if (!before || colOf(top) !== colOf(before) + 1) continue
    const free = at.top + pageH - before.bottom, need = fig.getBoundingClientRect().bottom - top.top + parseFloat(getComputedStyle(head).marginTop)
    const h = inner.getBoundingClientRect().height, k = ((h - (need - free)) / h) * (Number(inner.style.zoom) || 1) * 0.98
    if (k >= MIN_ZOOM && k < (Number(inner.style.zoom) || 1)) {
      const old = inner.style.zoom
      inner.style.zoom = String(k)
      if (colOf(head.getBoundingClientRect()) !== colOf(before)) inner.style.zoom = old
    }
  }
}

/** Hình lớn không vừa phần còn lại của trang: cho chữ phía sau lên trước, hình nằm đầu trang kế, như cách dàn hình của sách in.
    Chỉ đổi chỗ các khối anh em trong một bài (React không thêm bớt gì ở đây); thứ tự gốc được trả lại trước mỗi lần dàn. */
const TOO_EMPTY = 0.14
function floatFigures(flow: HTMLElement, blocks: HTMLElement, pageH: number, step: number) {
  const at = flow.getBoundingClientRect()
  const heading = (e: Element | null) => !!e && /^H[23]$/.test(e.tagName)
  const col = (r: DOMRect) => Math.floor((r.left - at.left + 2) / step)
  /** phần trang bỏ trống ngay trước khối e (kể cả tiêu đề dính liền phía trên) */
  const hole = (e: Element) => {
    let head = e
    while (heading(head.previousElementSibling)) head = head.previousElementSibling!
    const last = [...(head.previousElementSibling?.getClientRects() ?? [])].at(-1)
    return last && col(head.getClientRects()[0]) > col(last) ? 1 - (last.bottom - at.top) / pageH : 0
  }
  for (const fig of [...blocks.children].filter((e) => e.tagName === 'FIGURE')) {
    let best = hole(fig)
    if (best < TOO_EMPTY) continue
    const home = fig.nextElementSibling
    let spot = home
    for (let next = home, i = 0; next && i < 8 && !next.matches('figure, :has(.b-sao, .aspect-square)'); i++) {
      const after: Element | null = next.nextElementSibling
      blocks.insertBefore(fig, after)
      const wasHeading = heading(next)
      next = after
      if (wasHeading) continue
      const h = hole(fig)
      if (h < best - 0.03) { best = h; spot = after }
      if (best < TOO_EMPTY) break
    }
    blocks.insertBefore(fig, spot)
  }
}

/** Khổ sách theo chỗ trống và cỡ chữ. Số nguyên để các trang khớp nhau */
function layout(aw: number, ah: number, px: number, phone: boolean): PageBox {
  if (!phone && aw >= 960 && aw > ah) {
    const h = ah - 20, w = Math.floor(Math.min((aw - 80) / 2, Math.max(h * 0.82, 580, px * 32)))
    const outer = Math.max(44, Math.round(w * 0.1)), inner = Math.max(38, Math.round(w * 0.085))
    return { cols: 2, w, h, outer, inner, top: 50, bottom: 46, colW: w - outer - inner, gap: inner * 2, bare: false }
  }
  // Điện thoại: trang giấy chính là màn hình
  const bare = phone
  const w = bare ? aw : Math.min(aw - 48, Math.floor(Math.max(ah * 0.8, px * 36 + 112)))
  const side = bare ? Math.max(18, Math.floor((aw - px * 36) / 2)) : 56, tb = 36
  return { cols: 1, w, h: bare ? ah : ah - 16, outer: side, inner: side, top: bare ? 6 : tb, bottom: bare ? 40 : tb, colW: w - side * 2, gap: 48, bare }
}

export function BookPages({ ref, startAt, fontPx, heads, tail, phone, lifted, onTap, onPull, cover, depth, takeLeaving, onInfo, onEdge, children }: Props) {
  const area = useRef<HTMLDivElement>(null), book = useRef<HTMLDivElement>(null)
  const view = useRef<HTMLDivElement>(null), flow = useRef<HTMLDivElement>(null), end = useRef<HTMLSpanElement>(null)
  const [size, setSize] = useState({ w: 0, h: 0 })
  const [{ page, columns }, setPos] = useState({ page: 0, columns: 0 })
  const at = useRef(startAt), turning = useRef<Turning | null>(null)
  const order = useRef<Element[] | null>(null)

  const box = useMemo(() => layout(size.w, size.h, fontPx, phone), [size, fontPx, phone])
  const { cols, colW, gap } = box
  const step = cols * (colW + gap), pages = Math.max(1, Math.ceil(columns / cols))

  useLayoutEffect(() => {
    const el = area.current!
    const read = () => setSize((s) => { const w = Math.floor(el.clientWidth), h = Math.floor(el.clientHeight); return s.w === w && s.h === h ? s : { w, h } })
    read()
    const ro = new ResizeObserver(read)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  /** Đo đạc khi trang đang thu nhỏ: trả về cỡ thật trong lúc đo, nếu không tọa độ sẽ sai theo tỉ lệ */
  const flat = useCallback(<T,>(measure: () => T): T => {
    const el = area.current!
    if (!phone) return measure()
    el.style.transition = 'none'
    el.style.transform = 'none'
    try { return measure() } finally {
      el.style.transform = ''
      void el.offsetWidth
      el.style.transition = ''
    }
  }, [phone])

  /* Đếm cột bằng vị trí của mốc đặt cuối bài */
  const count = useCallback(() => {
    if (!flow.current || !end.current) return 0
    return Math.max(1, Math.floor((end.current.getBoundingClientRect().left - flow.current.getBoundingClientRect().left + 2) / (colW + gap)) + 1)
  }, [colW, gap])

  // Đổi khổ trang hoặc cỡ chữ: giữ nguyên chỗ đang đọc
  useLayoutEffect(() => {
    if (!size.w) return
    const place = () => {
      const blocks = flow.current!.querySelector<HTMLElement>('.book-flow')
      if (blocks) {
        order.current ??= [...blocks.children]
        if (order.current.some((e, i) => blocks.children[i] !== e)) blocks.append(...order.current)
      }
      fitFigures(flow.current!, box.h - box.top - box.bottom - 16, colW + gap, box.bare)
      if (blocks && box.bare) floatFigures(flow.current!, blocks, box.h - box.top - box.bottom - 16, colW + gap)
      const n = count(), last = Math.ceil(n / cols) - 1
      setPos({ columns: n, page: Math.min(last, Math.floor((at.current * n + 0.01) / cols)) })
    }
    flat(place)
    let live = true
    document.fonts.ready.then(() => { if (live) flat(place) })
    return () => { live = false; drop() }
  }, [size, box, cols, colW, gap, fontPx, count, flat])

  // Bấm sơ đồ làm nội dung dài ra hay ngắn lại: đếm lại, đứng yên ở trang đang xem
  useEffect(() => {
    let raf = 0
    const mo = new MutationObserver(() => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => { const n = flat(count); setPos((p) => (p.columns === n ? p : { columns: n, page: Math.min(p.page, Math.ceil(n / cols) - 1) })) })
    })
    mo.observe(flow.current!, { subtree: true, childList: true, characterData: true, attributes: true })
    return () => { mo.disconnect(); cancelAnimationFrame(raf) }
  }, [count, cols, flat])

  useLayoutEffect(() => { view.current!.scrollTo({ left: page * step, behavior: 'instant' }) }, [page, step])
  useEffect(() => {
    if (columns) onInfo({ page, pages, at: at.current, first: page * cols + 1, last: Math.min(columns, (page + 1) * cols), total: columns })
  }, [page, pages, columns, cols, onInfo])

  const go = (p: number) => {
    drop()
    const to = Math.min(pages - 1, Math.max(0, p))
    at.current = (to * cols) / Math.max(1, columns)
    setPos((s) => ({ ...s, page: to }))
  }

  /* ---------- Lật trang ---------- */
  const opening = (p: number): Opening => ({ flow: flow.current!, col: p * cols, columns, heads, tail })
  /** Bỏ tờ giấy đang lật, không đổi trang */
  function drop() {
    const t = turning.current
    if (!t) return
    cancelAnimationFrame(t.raf)
    turning.current = null
    t.fold.destroy()
  }
  /** Tờ giấy đã nằm xuống: đổi trang thật rồi mới cất tờ giấy */
  const land = (t: Turning) => {
    if (turning.current !== t) return
    if (t.landing && t.to !== null) {
      const to = t.to
      at.current = (to * cols) / Math.max(1, columns)
      flushSync(() => setPos((s) => ({ ...s, page: to })))
    }
    drop()
  }
  const lift = (d: 1 | -1, top = false): Turning | null => {
    const to = page + d
    if (to < 0 || to >= pages) return null
    drop()
    const fold = new PageFold(book.current!, box, opening(Math.min(page, to)), opening(Math.max(page, to)), d > 0 ? 'a' : 'b', top ? 0 : box.h)
    return (turning.current = { fold, d, to, landing: false, raf: 0 })
  }
  /** Đưa góc giấy tới x = to, vồng lên giữa đường */
  const glide = (t: Turning, to: Pt, ms: number, fn: (t: number) => number, arc: number, done?: () => void) => {
    cancelAnimationFrame(t.raf)
    const from = t.fold.p, bend = (t.fold.cy ? -1 : 1) * arc
    let start = 0
    const tick = (now: number) => {
      start ||= now
      const k = Math.min(1, (now - start) / ms), e = fn(k)
      t.fold.move({ x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e + bend * Math.sin(Math.PI * e) })
      if (k < 1) t.raf = requestAnimationFrame(tick)
      else done?.()
    }
    t.raf = requestAnimationFrame(tick)
  }
  /** Buông tay: lật hẳn sang hoặc trả về chỗ cũ */
  const release = (t: Turning, over: boolean, fromRest = false) => {
    t.landing = over
    const x = (over === t.d > 0 ? -1 : 1) * box.w, far = Math.abs(x - t.fold.p.x) / (2 * box.w)
    const full = cols === 2 ? 820 : 620
    glide(t, { x, y: t.fold.cy }, fromRest ? full : Math.max(180, full * 0.8 * far), fromRest ? ease : easeOut, fromRest ? box.h * 0.13 : 0, () => land(t))
  }
  const turn = (d: 1 | -1) => {
    const t = turning.current
    if (t && !t.landing && t.d === d && t.to !== null) { release(t, true, true); return }
    // Lật tiếp khi tờ trước chưa nằm xuống: cho nó xong ngay, rồi lật từ trang mới
    let now = page
    if (t) { now = t.landing && t.to !== null ? t.to : page; land(t) }
    if (now !== page) { queued.current = d; return }
    if (page + d < 0 || page + d >= pages) {
      onEdge(d, { d, box, from: { ...opening(page), flow: reduced() ? flow.current! : copyFlow(flow.current!) } })
      return
    }
    if (reduced()) { go(page + d); return }
    const n = lift(d)
    if (n) release(n, true, true)
  }
  const queued = useRef<1 | -1 | 0>(0)
  useEffect(() => { const d = queued.current; if (d) { queued.current = 0; turn(d) } })
  useImperativeHandle(ref, () => ({ turn, go }))

  // Vừa sang bài mới: tờ giấy mang trang cuối của bài cũ lật sang
  const ready = columns > 0
  useLayoutEffect(() => {
    if (!ready) return
    const l = takeLeaving()
    if (!l || reduced() || l.box.w !== box.w || l.box.h !== box.h || l.box.colW !== box.colW) return
    const here = opening(page), fwd = l.d > 0
    const fold = new PageFold(book.current!, box, fwd ? l.from : here, fwd ? here : l.from, fwd ? 'b' : 'a', box.h)
    fold.move({ x: fwd ? box.w : -box.w, y: box.h })
    const t: Turning = turning.current = { fold, d: l.d, to: null, landing: true, raf: 0 }
    release(t, true, true)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- chỉ chạy một lần, khi bài đã dàn trang
  }, [ready])
  useEffect(() => () => drop(), [])

  /* Kéo tờ giấy: cảm ứng thì ở đâu cũng được, chuột thì ở mép ngoài trang sách (để chữ vẫn bôi đen được) */
  const drag = useRef<{ id: number; x: number; y: number; from: Pt; t: Turning | null; edge: 1 | -1 | 0; k: number; vx: number; lx: number; lt: number } | null>(null)
  const dragged = useRef(false)
  /* Ghi lúc đặt ngón tay xuống: Safari trên iPhone không cho biết loại con trỏ trong sự kiện click */
  const press = useRef({ mouse: false, selecting: false })
  const selecting = () => !window.getSelection()?.isCollapsed
  const isTop = (y: number) => { const r = book.current!.getBoundingClientRect(); return y < r.top + r.height / 2 }
  const onPointerDown = (e: React.PointerEvent) => {
    const edge = Number((e.target as Element).closest<HTMLElement>('[data-edge]')?.dataset.edge ?? 0) as 1 | -1 | 0
    dragged.current = false
    if (!e.isPrimary) { if (drag.current?.t) release(drag.current.t, false); drag.current = null; return }
    press.current = { mouse: e.pointerType === 'mouse', selecting: selecting() }
    if (e.button || (e.pointerType === 'mouse' && !edge)) return
    if ((e.target as Element).closest('input') || innerScroller(e.target, area.current!, 'x')) return
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, from: { x: 0, y: 0 }, t: null, edge, k: book.current!.getBoundingClientRect().width / (box.w * cols), vx: 0, lx: e.clientX, lt: e.timeStamp }
  }
  const onPointerMove = (e: React.PointerEvent) => {
    const s = drag.current
    if (!s || s.id !== e.pointerId) return
    const dx = e.clientX - s.x, dy = e.clientY - s.y
    if (!s.t) {
      // Đang giữ để bôi đen chữ thì thôi; vùng bôi đen có sẵn từ trước không được cản việc lật
      if (!press.current.mouse && selecting()) {
        if (!press.current.selecting) { drag.current = null; return }
        window.getSelection()?.removeAllRanges()
      }
      if (Math.abs(dy) > 36 && Math.abs(dy) > Math.abs(dx) * 1.2) {
        drag.current = null
        if (!box.bare || innerScroller(e.target, area.current!, 'y')) return
        dragged.current = true
        onPull(dy < 0 ? 1 : -1)
        return
      }
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy) * 1.2) return
      const d = dx < 0 ? 1 : -1, held = turning.current
      if (s.edge && s.edge !== d) return
      dragged.current = true
      // Sang bài khác thì chưa có trang để lộ ra: lật luôn
      if (held?.landing || reduced() || page + d < 0 || page + d >= pages) { drag.current = null; turn(d); return }
      s.t = held && held.d === d ? held : lift(d, isTop(s.y))
      if (!s.t) return
      cancelAnimationFrame(s.t.raf)
      s.from = s.t.fold.p
      area.current!.setPointerCapture(e.pointerId)
    }
    if (turning.current !== s.t) { drag.current = null; return }
    if (e.timeStamp > s.lt) { s.vx = 0.6 * ((e.clientX - s.lx) / (e.timeStamp - s.lt)) + 0.4 * s.vx; s.lx = e.clientX; s.lt = e.timeStamp }
    // Một trang: nếp gấp đi theo ngón tay; hai trang: góc giấy đi theo con trỏ
    const gain = (cols === 1 ? 2 : 1) / s.k
    s.t.fold.move({ x: s.from.x + dx * gain, y: s.from.y + dy * (cols === 1 ? 0.6 : 1) / s.k })
  }
  const onPointerUp = (e: React.PointerEvent) => {
    const s = drag.current
    if (!s || s.id !== e.pointerId) return
    drag.current = null
    if (!s.t || turning.current !== s.t) return
    const { d } = s.t, v = e.timeStamp - s.lt > 90 ? 0 : -s.vx * d
    const gone = d > 0 ? (box.w - s.t.fold.p.x) / (2 * box.w) : (s.t.fold.p.x + box.w) / (2 * box.w)
    release(s.t, e.type !== 'pointercancel' && (v > 0.25 || (gone > 0.35 && v > -0.25)))
  }
  /* Rê chuột vào mép trang: góc giấy hé lên */
  const onEnter = (d: 1 | -1) => (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || e.buttons || reduced() || turning.current) return
    const top = isTop(e.clientY), t = lift(d, top)
    if (t) glide(t, { x: d * (box.w - 58), y: t.fold.cy + (top ? 26 : -26) }, 260, easeOut, 0)
  }
  const onLeave = () => { const t = turning.current; if (t && !t.landing && !drag.current?.t) release(t, false) }

  const onClickCapture = (e: React.MouseEvent) => { if (dragged.current) { dragged.current = false; e.preventDefault(); e.stopPropagation() } }
  /* Chạm mép trái, mép phải: lật trang. Chạm giữa, sát mép trên hay mép dưới: gọi bảng điều khiển */
  const onClick = (e: React.MouseEvent) => {
    const { mouse, selecting: had } = press.current
    if (mouse && !box.bare) return
    if (lifted) { onTap(); return }
    // Trong hình: chỗ bấm được (con trỏ bàn tay) thì để cho hình, chỗ còn lại vẫn lật trang
    if ((e.target as Element).closest(TAP_IGNORE) || getComputedStyle(e.target as Element).cursor === 'pointer') return
    // Chạm khi đang bôi đen chữ: chỉ bỏ bôi đen
    if (had || selecting()) { if (!mouse) window.getSelection()?.removeAllRanges(); return }
    const r = area.current!.getBoundingClientRect(), x = (e.clientX - r.left) / r.width
    if (box.bare && (e.clientY - r.top < 48 || r.bottom - e.clientY < 48)) onTap()
    else if (x < 0.28) turn(-1)
    else if (x > 0.72) turn(1)
    else onTap()
  }
  /* Lăn chuột: mỗi lượt lăn một trang, bỏ qua quán tính của bàn di */
  const wheel = useRef(0)
  const onWheel = (e: React.WheelEvent) => {
    const d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX
    if (e.ctrlKey || innerScroller(e.target, area.current!, d === e.deltaY ? 'y' : 'x')) return
    const fresh = e.timeStamp - wheel.current > 160
    if (Math.abs(d) < 4) return
    wheel.current = e.timeStamp
    if (fresh) turn(d > 0 ? 1 : -1)
  }

  /* Trình duyệt tự cuộn (phím Tab, tìm trong trang): đưa về đúng mép trang */
  const settle = useRef(0)
  const onScroll = () => {
    window.clearTimeout(settle.current)
    settle.current = window.setTimeout(() => {
      const el = view.current
      if (!el) return
      el.scrollTop = 0
      const p = Math.round(el.scrollLeft / step)
      if (p !== page) go(p)
      else if (Math.abs(el.scrollLeft - p * step) > 1) el.scrollTo({ left: p * step, behavior: 'instant' })
    }, 140)
  }
  useEffect(() => () => window.clearTimeout(settle.current), [])
  const onFocus = (e: React.FocusEvent) => {
    if (e.target === view.current) return
    const p = Math.floor((e.target.getBoundingClientRect().left - flow.current!.getBoundingClientRect().left + 1) / step)
    if (p !== page) go(p)
  }

  const two = cols === 2, first = page * cols
  const chrome = (right: boolean) => {
    const n = first + (right && two ? 1 : 0)
    return (
      <div className={cn('bk-page', right ? 'bk-right' : 'bk-left')} style={{ width: box.w, height: box.h, left: right && two ? box.w : 0 }}>
        {box.bare && columns > 0 && <div className="bk-foot" style={{ paddingInline: box.outer }}><span>{n === columns - 1 ? tail : heads[1]}</span><span>{n + 1}/{columns}</span></div>}
        {two && n < columns && <><div className="bk-head">{heads[right ? 1 : 0]}</div><div className="bk-folio">{n + 1}</div></>}
      </div>
    )
  }
  const edge = (d: 1 | -1) => (
    <div data-edge={d} aria-hidden className="bk-edge" style={{ width: box.outer - 6, [d > 0 ? 'right' : 'left']: 0 }}
      onPointerEnter={onEnter(d)} onPointerLeave={onLeave} onClick={(e) => { if ((e.nativeEvent as PointerEvent).pointerType === 'mouse') turn(d) }} />
  )

  return (
    <div ref={area} className={cn('bk-area', phone && 'bk-area-phone', phone && lifted && 'bk-lifted')} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp}
      onClickCapture={onClickCapture} onClick={onClick} onWheel={onWheel}>
      <div ref={book} className={cn('bk', two && 'bk-two', box.bare && 'bk-bare')}
        style={{ width: box.w * cols, height: box.h, '--cover': cover, '--read': `${2 + depth * 8}px`, '--left': `${2 + (1 - depth) * 8}px` } as React.CSSProperties}>
        {two && chrome(false)}
        {chrome(true)}
        {/* py-2: dấu của chữ ở dòng đầu trang nhô khỏi cột, chừa chỗ để không bị cắt */}
        <div ref={view} onScroll={onScroll} onFocus={onFocus} className="bk-view"
          style={{ left: box.outer, top: box.top, bottom: box.bottom, width: step - gap }}>
          <div ref={flow} inert={phone && lifted} className={cn('book', !columns && 'invisible', colW >= fontPx * 25 && 'book-justify', box.bare && 'book-phone')}
            style={{ columnWidth: colW, columnGap: gap, columnFill: 'auto', fontSize: fontPx, '--page-h': `${box.h - box.top - box.bottom - 16}px` } as React.CSSProperties}>
            {children}
            <span ref={end} aria-hidden className="block h-0" />
          </div>
          {/* Đệm để trang cuối cuộn được tới mép dù chỉ có một cột chữ */}
          <span aria-hidden className="absolute top-0 h-px w-px" style={{ left: pages * step - gap - 1 }} />
        </div>
        {!box.bare && <>{edge(-1)}{edge(1)}</>}
      </div>
    </div>
  )
}
