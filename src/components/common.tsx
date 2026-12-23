/* Thành phần dùng chung giữa các trang */
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { flatLessons } from '@/lib/courses'
import { useProgress } from '@/lib/store'
import { cn } from '@/lib/utils'
import type { Part } from '@/types/content'

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('mx-auto w-full max-w-[84rem] px-4 sm:px-6 lg:px-10', className)}>{children}</div>
}

/** Đầu trang danh mục: tên trang bên trái, một câu giới thiệu bên phải */
export function PageHeader({ title, desc }: { title: string; desc?: ReactNode }) {
  return (
    <Container>
      <div className="grid items-end gap-x-12 gap-y-3 border-b border-rule pt-10 pb-6 sm:pt-16 sm:pb-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)]">
        <h1 className="text-5xl leading-[1.05] font-bold text-primary sm:text-7xl">{title}</h1>
        {desc && <p className="leading-relaxed text-muted-foreground">{desc}</p>}
      </div>
    </Container>
  )
}

export const SectionTitle = ({ children, className }: { children: ReactNode; className?: string }) => (
  <h2 className={cn('text-4xl leading-[1.1] font-bold text-balance text-primary sm:text-5xl', className)}>{children}</h2>
)

export const TextLink = ({ to, children }: { to: string; children: ReactNode }) => (
  <Link to={to} className="font-semibold text-primary underline decoration-1 underline-offset-4 hover:decoration-2">{children}</Link>
)

/** Các ô số của bài học: đã học tô xanh, bài kế tiếp tô vàng */
export function LessonSquares({ cid, part, className }: { cid: string; part?: Part; className?: string }) {
  const done = useProgress()[cid] ?? {}, all = flatLessons(cid)
  const next = all.find((l) => !done[l.id]?.done)
  const list = part ? all.filter((l) => l.part.id === part.id) : all
  return (
    <ol className={cn('flex flex-wrap pt-px pl-px', className)}>
      {list.map((l) => (
        <li key={l.id} className="-mt-px -ml-px">
          <Link to={`/hoc/${cid}/${l.id}`} title={l.title} aria-label={`Bài ${l.n}: ${l.title}${done[l.id]?.done ? ' (đã học)' : ''}`}
            className={cn('grid size-11 place-items-center border border-rule font-heading text-lg font-semibold transition-colors',
              done[l.id]?.done ? 'bg-jade text-on-color' : l.id === next?.id ? 'bg-sun text-sun-foreground' : 'bg-background text-foreground hover:bg-sun-soft')}>
            {l.n}
          </Link>
        </li>
      ))}
    </ol>
  )
}

export function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
  return <div className="border-y border-rule py-16 text-center"><p className="text-lg font-bold">{title}</p>{children}</div>
}
