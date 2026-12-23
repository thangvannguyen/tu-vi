/* Định dạng chữ trong bài → React:
   **đậm**  *nghiêng*  ==tô sáng==  [[thuật ngữ]]  [[thuật ngữ|chữ hiển thị]]  [chữ](#/duong-dan)
   Trong chữ của liên kết tới một bài, dấu # được thay bằng số thứ tự bài: [bài #](#/hoc/khoa/bai) */
import { Fragment, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { findTerm } from '@/data/glossary'
import { lessonNo } from '@/lib/courses'

const RE = /\[\[([^\]|]+)(?:\|([^\]]+))?\]\]|\[([^\]]+)\]\((#[^)]+)\)|\*\*([^*]+)\*\*|\*([^*\n]+)\*|==([^=]+)==/g

function parseMd(s: string | undefined | null, key = 'm'): ReactNode[] {
  if (s == null) return []
  const str = String(s), out: ReactNode[] = []
  let last = 0, i = 0
  for (const m of str.matchAll(RE)) {
    const at = m.index ?? 0
    if (at > last) out.push(str.slice(last, at))
    const k = `${key}-${i++}`
    if (m[1]) {
      const g = findTerm(m[1]), label = m[2] || m[1]
      out.push(g ? <GlossTerm key={k} term={g.t} def={g.d}>{label}</GlossTerm> : label)
    } else if (m[3]) {
      out.push(<Link key={k} to={m[4].slice(1)}>{parseMd(m[3].replace('#', () => String(lessonNo(m[4]) ?? '')), k)}</Link>)
    } else if (m[5]) out.push(<strong key={k} className="font-semibold text-foreground">{parseMd(m[5], k)}</strong>)
    else if (m[6]) out.push(<em key={k}>{parseMd(m[6], k)}</em>)
    else if (m[7]) out.push(<mark key={k}>{parseMd(m[7], k)}</mark>)
    last = at + m[0].length
  }
  if (last < str.length) out.push(str.slice(last))
  return out
}

export function Md({ x }: { x?: string | null }) {
  return <Fragment>{parseMd(x)}</Fragment>
}

/* Thuật ngữ: rê chuột (máy tính) hoặc chạm (điện thoại) để xem giải thích */
function GlossTerm({ term, def, children }: { term: string; def: string; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const t = useRef<number | undefined>(undefined)
  const hover = (v: boolean) => (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    window.clearTimeout(t.current)
    t.current = window.setTimeout(() => setOpen(v), v ? 120 : 160)
  }
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button type="button" className="gl-term inline p-0 text-left font-[inherit] leading-[inherit]" onPointerEnter={hover(true)} onPointerLeave={hover(false)}>
          {children}
        </button>
      </PopoverTrigger>
      <PopoverContent side="top" className="w-72 text-sm leading-relaxed" onPointerEnter={hover(true)} onPointerLeave={hover(false)} onOpenAutoFocus={(e) => e.preventDefault()}>
        <p className="mb-1 font-semibold text-foreground">{term}</p>
        <p className="text-muted-foreground"><Md x={def} /></p>
      </PopoverContent>
    </Popover>
  )
}
