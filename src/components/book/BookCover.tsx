/* Bìa sách: tên lớn ở trên, hình vẽ riêng của từng quyển tràn mép dưới, gáy đóng chỉ và mép giấy ló ra bên phải */
import { coverLook } from '@/lib/book'
import { cn } from '@/lib/utils'
import type { Course } from '@/types/content'
import { CoverArt } from './cover-art'

/** solid: chỉ mặt bìa, không vẽ mép giấy (dùng cho sách 3D đã có khối giấy riêng) */
export function BookCover({ course: c, className, solid }: { course: Course; className?: string; solid?: boolean }) {
  const { bg, ink, hot } = coverLook(c.id)
  return (
    <span aria-hidden className={cn('@container relative block aspect-[3/4]', className)} style={{ '--cover': bg, '--hot': hot, color: ink } as React.CSSProperties}>
      {/* Ruột giấy */}
      {!solid && <span className="absolute inset-y-[1%] right-0 w-[6%] rounded-r-[2px] bg-[repeating-linear-gradient(90deg,#d9cdbb_0_1px,#fbf6ec_1px_2.5px)]" />}
      <span className={cn('absolute inset-y-0 left-0 overflow-hidden bg-(--cover)', solid ? 'right-0' : 'right-[2.4%] rounded-l-[2px] rounded-r-[3px]')}>
        <CoverArt cid={c.id} />
        <span className="absolute inset-x-0 top-0 pt-[8%] pr-[7%] pl-[18%]">
          <span className="flex items-baseline justify-between text-[7cqw] leading-tight font-semibold"><span>Tử Vi</span><span>{c.level}</span></span>
          <span className="mt-[4%] block font-heading text-[21cqw] leading-[1.04] font-extrabold">{c.title.replace('Tử Vi ', '').split(' ').map((w) => <span key={w} className="block">{w}</span>)}</span>
        </span>
        {/* Gáy đóng chỉ */}
        <span className="absolute inset-y-0 left-0 w-[11%] bg-(--cover)" />
        <svg viewBox="0 0 33 400" preserveAspectRatio="none" className="absolute inset-y-0 left-0 h-full w-[11%]" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path vectorEffect="non-scaling-stroke" d="M32 0V400M0 38H32M0 52H32M0 146H32M0 254H32M0 348H32M0 362H32" />
        </svg>
        <span className="absolute inset-y-0 left-[11%] w-[5%] bg-linear-to-r from-black/25 to-transparent" />
      </span>
    </span>
  )
}
