/* Quyển sách khối thật bằng CSS 3D: bìa trước, bìa sau, gáy và ba mép giấy. Cỡ lấy theo --w đặt ở phần tử ngoài */
import { motion, useReducedMotion } from 'motion/react'
import { BookCover } from '@/components/book/BookCover'
import { coverLook } from '@/lib/book'
import type { Course } from '@/types/content'

const PAPER = 'repeating-linear-gradient(var(--dir), #d8ccb8 0 1px, #fdf9f0 1px 3px)'

/** front: quay mặt bìa ra (xoay trọn một vòng), không thì đứng nghiêng khoe gáy */
export function Book3D({ course: c, front }: { course: Course; front: boolean }) {
  const { bg, ink } = coverLook(c.id), still = useReducedMotion()
  return (
    <span aria-hidden className="block [perspective:110rem] [--d:calc(var(--w)*.17)] [--h:calc(var(--w)*4/3)]" style={{ width: 'var(--w)', height: 'var(--h)' }}>
      <motion.span initial={false} animate={{ rotateY: front ? (still ? -26 : -386) : 36, rotateX: front ? 4 : 2 }} transition={still ? { duration: 0 } : { type: 'spring', stiffness: 42, damping: 13 }}
        className="relative block size-full [transform-style:preserve-3d]">
        <span className="absolute inset-0 [backface-visibility:hidden] [transform:translateZ(calc(var(--d)/2))]"><BookCover course={c} solid /></span>
        <span className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)_translateZ(calc(var(--d)/2))]" style={{ background: bg, color: ink }}>
          <span className="absolute inset-[7%] border-2 border-current opacity-60" /><span className="absolute inset-0 grid place-items-center font-heading text-[calc(var(--w)*.13)] leading-tight font-bold">Tử Vi Học Đường</span>
        </span>
        {/* Gáy */}
        <span className="absolute inset-y-0 left-1/2 flex items-center justify-center [backface-visibility:hidden]" style={{ width: 'var(--d)', marginLeft: 'calc(var(--d) / -2)', transform: 'rotateY(-90deg) translateZ(calc(var(--w) / 2))', background: `linear-gradient(90deg, #0000004d, #0000 35%, #00000026), ${bg}`, color: ink }}>
          <span className="font-heading text-[calc(var(--w)*.105)] leading-none font-extrabold whitespace-nowrap [writing-mode:vertical-rl]">{c.title}</span>
        </span>
        {/* Mép giấy: phải, trên, dưới; lùi vào một chút so với bìa */}
        <span className="absolute inset-y-[1%] left-1/2" style={{ '--dir': '90deg', width: 'calc(var(--d) - 4px)', marginLeft: 'calc(var(--d) / -2 + 2px)', transform: 'rotateY(90deg) translateZ(calc(var(--w) / 2 - 3px))', background: PAPER } as React.CSSProperties} />
        {[1, -1].map((s) => <span key={s} className="absolute inset-x-[1%] top-1/2" style={{ '--dir': '0deg', height: 'calc(var(--d) - 4px)', marginTop: 'calc(var(--d) / -2 + 2px)', transform: `rotateX(${s * 90}deg) translateZ(calc(var(--h) / 2 - 3px))`, background: PAPER } as React.CSSProperties} />)}
      </motion.span>
    </span>
  )
}
