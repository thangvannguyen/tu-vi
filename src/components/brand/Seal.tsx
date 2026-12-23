/* Dấu triện son khắc hai chữ 紫微 (Tử Vi) — logo của trang, luôn đặt trên nền tía */
import { cn } from '@/lib/utils'

export function Seal({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={cn('size-9 shrink-0', className)}>
      <path d="M3.4 3.9c7.6-.9 25.7-.5 33.2-.6.7 8.4.4 25.4.3 33.1-8 .8-25.6.3-33.4.5-.6-8.1-.4-24.9-.1-33z" fill="var(--sun)" />
      <path d="M7.2 7.3h25.6v25.5H7.2z" fill="none" stroke="var(--panel)" strokeWidth="1.1" opacity=".85" />
      <text x="20" y="19" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--panel)" style={{ fontFamily: 'var(--font-han)' }}>紫</text>
      <text x="20" y="30.6" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--panel)" style={{ fontFamily: 'var(--font-han)' }}>微</text>
    </svg>
  )
}

export function Brand({ className }: { className?: string }) {
  return (
    <span className={cn('flex items-center gap-2.5', className)}>
      <Seal />
      <span className="font-heading text-[1.35rem] leading-none font-bold">Tử Vi Học Đường</span>
    </span>
  )
}
