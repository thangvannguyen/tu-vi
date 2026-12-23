import type { FigureOptions } from '@/types/content'

const PARTS = [
  { name: 'Tự lực', percent: 70, color: 'var(--jade)', text: 'Phúc đức tự tạo, tu sửa Thân – Khẩu – Ý' },
  { name: 'Tha lực', percent: 30, color: 'var(--gold)', text: 'Phong thủy, cầu nguyện, người giúp…' },
]

/** Vành khuyên tự lực và tha lực */
export function Donut({ center, center2 }: FigureOptions['donut']) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <svg viewBox="0 0 160 160" role="img" aria-label="Tỷ lệ" className="size-45" textAnchor="middle">
        {PARTS.map((p, i) => (
          <circle key={p.name} cx="80" cy="80" r="60" pathLength={100} fill="none" stroke={p.color} strokeWidth="26" strokeDasharray={`${p.percent} ${100 - p.percent}`} strokeDashoffset={i === 0 ? 0 : -PARTS[0].percent} transform="rotate(-90 80 80)" />
        ))}
        <text x="80" y="76" className="fill-primary text-[15px] font-bold">{center}</text>
        <text x="80" y="95" className="fill-muted-foreground text-[11px] font-semibold">{center2}</text>
      </svg>
      <div className="max-w-84 space-y-3">
        {PARTS.map((p) => (
          <div key={p.name} className="flex gap-2.5">
            <i className="mt-1.5 size-3.5 shrink-0 rounded-sm" style={{ background: p.color }} />
            <div><b className="block">{p.name} · {p.percent}%</b><span className="text-sm text-muted-foreground">{p.text}</span></div>
          </div>
        ))}
      </div>
    </div>
  )
}
