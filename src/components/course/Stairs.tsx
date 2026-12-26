/* Ba quyển đứng trên ba bậc thang cao dần */
import { useInView } from 'motion/react'
import { useRef } from 'react'
import { Link } from 'react-router'
import { Book3D } from '@/components/home/Book3D'
import { COURSES } from '@/data/courses'
import { flatLessons } from '@/lib/courses'
import { cn } from '@/lib/utils'

const STEP = [
  { h: 'h-[7rem] sm:h-[8.75rem] wide:h-[9.5rem]', bg: '#4a1640' },
  { h: 'h-[10rem] sm:h-[12rem] wide:h-[13.5rem]', bg: '#5c1d50' },
  { h: 'h-[13rem] sm:h-[15.25rem] wide:h-[17.5rem]', bg: '#702863' },
]
const DOTS = [[4, 62], [11, 30], [19, 48], [27, 12], [36, 34], [44, 8], [52, 26], [59, 5], [66, 20], [73, 44], [94, 12], [97, 40]]

export function Stairs({ className }: { className?: string }) {
  const ref = useRef<HTMLOListElement>(null), seen = useInView(ref, { once: true, amount: 0.3 })
  return (
    <ol ref={ref} className={cn('relative grid grid-cols-3 items-end', className)}>
      <li aria-hidden className="pointer-events-none absolute inset-0">{DOTS.map(([x, y], i) => <span key={x} style={{ left: `${x}%`, top: `${y}%` }} className={cn('absolute rounded-full bg-[#f3cf6b]', i % 3 ? 'size-1 opacity-60' : 'size-1.5')} />)}</li>
      {COURSES.filter((c) => c.status === 'open').map((c, i) => (
        <li key={c.id} className="relative min-w-0">
          <Link to={`/khoa-hoc/${c.id}`} className="group block outline-offset-[-6px]">
            <span className="relative flex justify-center [--w:clamp(4.5rem,11vw,9.5rem)] wide:[--w:11.5rem]">
              {/* Vầng trăng ở đỉnh, đỡ cho bìa sẫm của quyển cuối */}
              {i === 2 && <span aria-hidden className="absolute bottom-[-8%] left-1/2 aspect-square w-[calc(var(--w)*1.75)] -translate-x-1/2 rounded-full bg-[#ffc928]" />}
              <span className="relative mb-[calc(var(--w)*.06)] transition-transform duration-500 ease-out group-hover:-translate-y-3"><Book3D course={c} front={seen} /></span>
            </span>
            <span className={cn('relative flex flex-col px-2.5 pt-3 sm:px-6 sm:pt-4', STEP[i].h)} style={{ background: STEP[i].bg }}>
              <span className="text-xs font-medium text-white/85 sm:text-sm wide:text-base">{c.level}</span>
              <span className="font-heading text-[clamp(1.05rem,min(5.1vw,.7rem+1.9vw),2.75rem)] leading-[1.05] font-extrabold whitespace-nowrap text-white decoration-2 underline-offset-4 group-hover:underline">{c.title.replace('Tử Vi ', '')}</span>
              <span className="mt-0.5 text-xs text-white/85 sm:mt-1 sm:text-sm wide:text-base">{flatLessons(c.id).length} bài<span className="max-sm:hidden">, khoảng {c.hours} giờ</span></span>
            </span>
          </Link>
        </li>
      ))}
    </ol>
  )
}
