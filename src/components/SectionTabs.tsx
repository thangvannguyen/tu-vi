import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Container } from '@/components/common'
import { cn } from '@/lib/utils'

/** Thanh mục dính trên đầu, children nằm trên hàng mục: mục đang đọc được tô đậm và tự trượt vào giữa */
export function SectionTabs({ parts, children }: { parts: { id: string; tab: string }[]; children?: ReactNode }) {
  const [on, setOn] = useState(parts[0]?.id), row = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const f = () => {
      let now = parts[0]?.id
      for (const p of parts) if ((document.getElementById(p.id)?.getBoundingClientRect().top ?? Infinity) < 180) now = p.id
      setOn(now)
    }
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [parts])
  useEffect(() => {
    const r = row.current, b = r?.querySelector<HTMLElement>('[aria-current]')
    if (r && b) r.scrollTo({ left: b.offsetLeft - (r.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' })
  }, [on])
  return (
    <nav aria-label="Các mục trong trang" className="sticky top-14 z-20 border-b border-rule bg-background">
      {children}
      {parts.length > 0 && <Container className="max-sm:px-0">
        <div ref={row} className="deck relative flex gap-6 overflow-x-auto max-sm:px-4">
          {parts.map((p) => (
            <button key={p.id} type="button" aria-current={on === p.id ? 'true' : undefined} onClick={() => document.getElementById(p.id)?.scrollIntoView({ behavior: 'smooth' })}
              className={cn('h-13 shrink-0 border-b-3 pt-0.5 text-sm font-semibold whitespace-nowrap transition-colors', on === p.id ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground')}>{p.tab}</button>
          ))}
        </div>
      </Container>}
    </nav>
  )
}
