/* Icon tự dựng của dự án: <Icon name="star" />. Danh sách hình nằm ở paths.tsx */
import { memo } from 'react'
import { cn } from '@/lib/utils'
import { ICONS, type IconName } from './paths'

export type { IconName }

export const Icon = memo(function Icon({ name, className, label }: { name: IconName; className?: string; label?: string }) {
  return (
    <span
      data-slot="icon"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn('inline-flex size-5 shrink-0 items-center justify-center [&>svg]:size-full', className)}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{ICONS[name]}</svg>
    </span>
  )
})

/** Icon đặt bên trong một <svg> khác */
export function IconGlyph({ name, ...props }: { name: IconName } & React.SVGProps<SVGGElement>) {
  return <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>{ICONS[name]}</g>
}
