/* Thành phần dùng chung giữa các trang */
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { Progress } from '@/components/ui/progress'
import { courseStats } from '@/lib/courses'
import { useProgress } from '@/lib/store'
import { cn } from '@/lib/utils'

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('mx-auto w-full max-w-[84rem] px-4 sm:px-6 lg:px-10', className)}>{children}</div>
}

export const SectionTitle = ({ children, className }: { children: ReactNode; className?: string }) => (
  <h2 className={cn('text-3xl leading-[1.12] font-bold text-balance text-primary sm:text-4xl', className)}>{children}</h2>
)

export const TextLink = ({ to, children }: { to: string; children: ReactNode }) => (
  <Link to={to} className="font-semibold text-primary underline decoration-1 underline-offset-4 hover:decoration-2">{children}</Link>
)

/** Tiến độ một khóa: thanh vàng và số bài đã học. onPanel: đặt trên mảng tía */
export function CourseProgress({ cid, onPanel, className }: { cid: string; onPanel?: boolean; className?: string }) {
  const { done, total, pct } = courseStats(cid, useProgress())
  return (
    <div className={className}>
      <Progress value={pct} aria-label="Tiến độ khóa học" className={cn('h-1.5 rounded-none', onPanel && 'bg-white/20 [&>[data-slot=progress-indicator]]:bg-sun')} />
      <p className={cn('mt-2 text-sm', onPanel ? 'text-panel-muted' : 'text-muted-foreground')}>{done ? `Đã học ${done} trên ${total} bài` : `${total} bài, chưa học bài nào`}</p>
    </div>
  )
}

export function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
  return <div className="border-y border-rule py-16 text-center"><p className="text-lg font-bold">{title}</p>{children}</div>
}
