/* Quyển sách ở giữa, mỗi vòng là một phần, mỗi ngôi sao là một bài. Học xong bài nào thì sao ấy sáng */
import { useInView } from 'motion/react'
import { useRef } from 'react'
import { Book3D } from '@/components/home/Book3D'
import { cn } from '@/lib/utils'
import type { Course, Part } from '@/types/content'

const spark = (x: number, y: number, r: number) => `M${x} ${y - r}Q${x + r * 0.16} ${y - r * 0.16} ${x + r} ${y}Q${x + r * 0.16} ${y + r * 0.16} ${x} ${y + r}Q${x - r * 0.16} ${y + r * 0.16} ${x - r} ${y}Q${x - r * 0.16} ${y - r * 0.16} ${x} ${y - r}Z`

export function LessonOrbit({ course, parts, done, next, className }: { course: Course; parts: Part[]; done: (id: string) => boolean; next?: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null), seen = useInView(ref, { once: true })
  const rings = parts.filter((p) => p.lessons.length), gap = Math.min(15, 92 / Math.max(1, rings.length - 1))
  return (
    <div ref={ref} aria-hidden className={cn('relative aspect-square', className)}>
      <svg viewBox="-205 -205 410 410" className="absolute inset-0 size-full overflow-visible">
        <circle r="90" fill="#5c1d50" />
        {rings.map((p, i) => {
          const r = 104 + i * gap
          return (
            <g key={p.id} className="animate-[spin_var(--t)_linear_infinite] motion-reduce:animate-none" style={{ '--t': `${150 + i * 35}s`, animationDirection: i % 2 ? 'reverse' : 'normal' } as React.CSSProperties}>
              <circle r={r} fill="none" stroke="#7a4a70" strokeWidth=".8" />
              {p.lessons.map((l, j) => {
                const a = ((j + i * 0.37) / p.lessons.length) * Math.PI * 2 - Math.PI / 2, x = r * Math.cos(a), y = r * Math.sin(a)
                if (l.id === next) return <path key={l.id} d={spark(x, y, 13)} fill="#ffc928" stroke="#1d0519" strokeWidth="1.500" />
                return <circle key={l.id} cx={x} cy={y} r={done(l.id) ? 4.2 : 3} fill={done(l.id) ? '#ffc928' : '#c9a3c0'} />
              })}
            </g>
          )
        })}
      </svg>
      <span className="absolute inset-0 grid place-items-center [--w:5.2rem] md:[--w:clamp(5.2rem,11vw,7.2rem)] wide:[--w:8.6rem]"><Book3D course={course} front={seen} /></span>
    </div>
  )
}
