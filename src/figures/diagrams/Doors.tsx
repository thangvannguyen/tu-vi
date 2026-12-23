import type { ReactNode } from 'react'
import { Caption } from '../ui/display'

function Door({ open }: { open?: boolean }) {
  return (
    <svg viewBox="0 0 120 130" aria-hidden="true" className="mx-auto h-32 w-30">
      <rect x="20" y="12" width="80" height="108" rx="3" className="fill-panel" />
      {open ? (
        <>
          <path d="M24 16 L70 26 L70 112 L24 116z" className="fill-tho stroke-panel stroke-[1.5]" />
          <circle cx="62" cy="70" r="2.5" className="fill-sun" />
          <path d="M76 30 L96 20 M78 60 L98 60 M76 92 L96 102" className="stroke-tho stroke-2 [stroke-linecap:round]" />
        </>
      ) : (
        <>
          <rect x="24" y="16" width="72" height="100" className="fill-tho stroke-panel stroke-[1.5]" />
          <rect x="14" y="58" width="92" height="9" rx="2" className="fill-bad" />
          <circle cx="86" cy="80" r="2.5" className="fill-sun" />
        </>
      )}
      <line x1="10" y1="120" x2="110" y2="120" className="stroke-input stroke-2" />
    </svg>
  )
}
const Card = ({ title, open, children }: { title: string; open?: boolean; children: ReactNode }) => (
  <div className="rounded-lg border bg-card p-4 text-center">
    <Door open={open} />
    <p className="mt-2 font-semibold">{title}</p>
    <p className="mt-1 text-sm leading-relaxed text-foreground/80">{children}</p>
  </div>
)

/** Tuần, Triệt ví như hai cánh cửa */
export function Doors() {
  return (
    <>
      <div className="grid gap-3 @md:grid-cols-2">
        <Card open title="Tuần — cửa khép hờ">Cái tốt lọt qua ít, cái xấu cũng lọt qua ít. Tác động mạnh ở <b>hậu vận</b> (sau 3x tuổi).</Card>
        <Card title="Triệt — cửa đóng chặt">Chặn mạnh hơn cả tốt lẫn xấu. Tác động mạnh ở <b>tiền vận</b> (trước 3x tuổi).</Card>
      </div>
      <Caption>Tuần, Triệt không phải là sao. Mỗi thứ chắn ngang <b>2 cung</b> liền nhau và kéo chúng về mức trung bình: cung xấu bớt xấu, cung tốt bớt tốt.</Caption>
    </>
  )
}
