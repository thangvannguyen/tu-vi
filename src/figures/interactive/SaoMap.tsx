import { useState } from 'react'
import { MAP_TONE, baseTones } from '@/components/stars/sao-tones'
import { SAO_O_CUNG } from '@/data/sao-o-cung'
import { CHI } from '@/domain/dia-chi'
import { cn } from '@/lib/utils'
import type { FigureOptions } from '@/types/content'

const CHINH_NAMES = ['Tử Vi', 'Thiên Phủ', 'Vũ Khúc', 'Thiên Tướng', 'Thất Sát', 'Phá Quân', 'Liêm Trinh', 'Tham Lang', 'Thiên Cơ', 'Thái Âm', 'Thiên Đồng', 'Thiên Lương', 'Cự Môn', 'Thái Dương']

/** Bản đồ một cung: 14 chính tinh × 12 Chi, ô nào tốt, vừa, xấu. Bấm một ô để đọc */
export function SaoMap({ cung }: FigureOptions['saoMap']) {
  const [sel, setSel] = useState<[star: number, chi: number]>([0, 6])
  const all = SAO_O_CUNG[cung].nhom.flatMap((n) => n.entries)
  const stars = CHINH_NAMES.map((name) => {
    const e = all.find((x) => x.name === name)
    return [...(e?.rows ?? []), ...(e?.cheo ?? [])]
  })
  const [star, chi] = sel
  const found = stars[star].filter((r) => r.base && r.chi.includes(chi))
  return (
    <>
      <div className="grid grid-cols-[5.4rem_repeat(12,minmax(0,1fr))] border-t border-l border-rule text-xs @lg:grid-cols-[7rem_repeat(12,minmax(0,1fr))] @lg:text-sm">
        <span className="border-r border-b border-rule" />
        {CHI.map((c, i) => <span key={c} className={cn('grid h-11 place-items-center border-r border-b border-rule font-semibold', i === chi && 'bg-muted')}><span className="-rotate-90 @lg:rotate-0">{c}</span></span>)}
        {CHINH_NAMES.map((name, s) => {
          const tones = baseTones(stars[s])
          return [
            <span key={name} className={cn('flex h-8 items-center whitespace-nowrap border-r border-b border-rule pl-1 @lg:pl-2 font-semibold', s === star && 'bg-muted')}>{name}</span>,
            ...CHI.map((c, i) => {
              const tone = tones[i], on = s === star && i === chi
              return (
                <button key={name + c} type="button" aria-pressed={on} aria-label={`${name} ở ${c}: ${tone ? MAP_TONE[tone].label : 'sách không nói riêng'}`} onClick={() => setSel([s, i])}
                  className={cn('h-8 border-r border-b border-rule transition-colors focus-visible:relative focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-ring', tone ? (on ? MAP_TONE[tone].solid : MAP_TONE[tone].soft) : on && 'bg-muted', on && 'font-bold')}>
                  {tone && <span aria-hidden>{MAP_TONE[tone].sign}</span>}
                </button>
              )
            }),
          ]
        })}
      </div>
      <p className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
        {Object.values(MAP_TONE).map((t) => <span key={t.label} className="flex items-center gap-1.5"><span className={cn('grid size-5 place-items-center text-xs font-bold', t.soft)}>{t.sign}</span>{t.label}</span>)}
        <span>Ô trống: sách không nói riêng.</span>
      </p>
      <div aria-live="polite" className="mt-4 min-h-24 bg-muted p-4">
        <p className="font-semibold">{CHINH_NAMES[star]} ở {CHI[chi]}</p>
        {found.length ? found.map((r) => <p key={r.cond} className="mt-1">{r.base === 2 && <b>{r.cond}: </b>}{r.text}</p>) : <p className="mt-1 text-muted-foreground">Sách không nói riêng về vị trí này. Xem độ sáng và sao đi cùng.</p>}
      </div>
    </>
  )
}
