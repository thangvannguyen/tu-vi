import { useState } from 'react'
import { Link } from 'react-router'
import { Icon } from '@/components/icons'
import { COURSE_PARTS } from '@/data/courses'
import { flatLessons } from '@/lib/courses'
import { useProgress } from '@/lib/store'
import { cn } from '@/lib/utils'

/* Danh sách bài theo phần — dùng ở cột trái bài học, ngăn trượt trên điện thoại và mục lục khi đọc sách */
export function LessonNav({ cid, lid, base = 'hoc', replace, state, onPick }: { cid: string; lid: string; base?: 'hoc' | 'doc'; replace?: boolean; state?: unknown; onPick?: (lid: string) => void }) {
  const prog = useProgress(), pr = prog[cid] || {}, all = flatLessons(cid)
  const [open, setOpen] = useState<Record<string, boolean>>(() => ({ [all.find((l) => l.id === lid)?.part.id || '']: true }))
  return (
    <nav aria-label="Bài trong khóa" className="divide-y">
      {COURSE_PARTS[cid].map((p) => {
        const isOpen = open[p.id]
        return (
          <div key={p.id}>
            <button type="button" onClick={() => setOpen((o) => ({ ...o, [p.id]: !o[p.id] }))} aria-expanded={!!isOpen} className="flex min-h-11 w-full items-start gap-2 px-2 py-2.5 text-left hover:bg-sun-soft">
              <Icon name="down" className={cn('mt-0.5 size-4 text-muted-foreground transition-transform', !isOpen && '-rotate-90')} />
              <span className="min-w-0"><span className="block text-xs text-muted-foreground">{p.no}</span><span className="block text-sm font-bold">{p.title}</span></span>
            </button>
            {isOpen && (
              <div className="mb-3">
                {p.lessons.map((l) => {
                  const n = all.findIndex((x) => x.id === l.id) + 1, on = l.id === lid, done = pr[l.id]?.done
                  return (
                    <Link key={l.id} to={`/${base}/${cid}/${l.id}`} replace={replace} state={state} onClick={() => onPick?.(l.id)} aria-current={on ? 'page' : undefined}
                      className={cn('flex gap-2.5 px-2 py-2 text-sm leading-snug transition-colors', on ? 'bg-sun font-bold text-sun-foreground' : 'text-muted-foreground hover:bg-sun-soft hover:text-foreground')}>
                      <span className={cn('mt-px w-5 shrink-0 text-right text-xs tabular-nums')}>{done ? <Icon name="check" className={cn('size-4', !on && 'text-jade')} /> : n}</span>
                      <span>{l.title}</span>
                    </Link>
                  )
                })}
                {p.locked && <p className="flex items-center gap-2 px-2 py-2 text-sm text-muted-foreground"><Icon name="lock" className="size-3.5" />Sắp cập nhật</p>}
                {p.link && base === 'hoc' && <Link to={p.link.href.slice(1)} onClick={() => onPick?.('')} className="flex items-center gap-2 px-2 py-2 pl-9 text-sm text-primary hover:bg-sun-soft"><Icon name={p.link.i} className="size-4" />{p.link.t}</Link>}
              </div>
            )}
          </div>
        )
      })}
    </nav>
  )
}
