/* Chấm màu ngũ hành của sao */
import { hanhColor, type HanhId } from '@/domain/ngu-hanh'
import { cn } from '@/lib/utils'

export const HanhDot = ({ h, className }: { h?: HanhId | ''; className?: string }) => (
  <span className={cn('size-2.5 shrink-0 rounded-full', className)} style={{ background: hanhColor(h) }} />
)
