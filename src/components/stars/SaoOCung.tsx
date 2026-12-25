/* Nghĩa của một sao ở một cung: lá số nhỏ tô sẵn chỗ tốt xấu, kèm từng trường hợp */
import { useState } from 'react'
import { Link } from 'react-router'
import { Icon } from '@/components/icons'
import type { SaoEntry, SaoNhom, SaoRow } from '@/data/sao-o-cung'
import { STARS } from '@/data/stars'
import { CHI, CHI_POS } from '@/domain/dia-chi'
import { cn } from '@/lib/utils'
import { HanhDot } from '.'
import { MAP_TONE, baseTones } from './sao-tones'

const findStar = (name: string) => STARS.find((s) => s.name.replace(/ \(.*\)/, '') === name)

/** Lá số nhỏ tô sẵn chỗ tốt xấu; active: chỉ tô các Chi của dòng đang trỏ */
export function MiniBoard({ rows, active, className }: { rows: Pick<SaoRow, 'tone' | 'chi' | 'base'>[]; active: Pick<SaoRow, 'tone' | 'chi'> | null; className?: string }) {
  const tones = baseTones(rows)
  return (
    <div aria-hidden className={cn('grid aspect-square w-34 shrink-0 grid-cols-4 grid-rows-4 border-t border-l border-rule text-xs font-semibold', className)}>
      <span className="col-span-2 col-start-2 row-span-2 row-start-2 border-r border-b border-rule" />
      {CHI.map((name, c) => {
        const tone = tones[c], on = active?.chi.includes(c), [col, row] = CHI_POS[c]
        return (
          <span key={name} style={{ gridColumn: col + 1, gridRow: row + 1 }}
            className={cn('grid place-items-center border-r border-b border-rule transition-colors duration-200',
              on ? cn(MAP_TONE[active!.tone].solid, 'motion-safe:animate-in motion-safe:zoom-in-90') : active ? 'text-muted-foreground' : tone ? MAP_TONE[tone].soft : 'text-muted-foreground')}>
            {name}
          </span>
        )
      })}
    </div>
  )
}

function RowBody({ r }: { r: SaoRow }) {
  const t = MAP_TONE[r.tone]
  return (
    <>
      <Icon name={t.icon} className={cn('mt-1 size-4', t.text)} />
      <span className="sr-only">{t.label}: </span>
      <span className="b-run min-w-0 @xl:grid @xl:grid-cols-[11rem_minmax(0,1fr)] @xl:gap-4">
        <span className="block font-semibold text-foreground">{r.cond}</span>
        <span className="block">{r.text}</span>
      </span>
    </>
  )
}
const rowClass = 'grid w-full grid-cols-[1rem_minmax(0,1fr)] gap-x-3 px-2 py-2 text-left'

/** full: dùng ngoài bài học, hiện đủ các dòng và không ghi số trang sách */
export function SaoEntryView({ entry: e, full }: { entry: SaoEntry; full?: boolean }) {
  const rows: SaoRow[] = full ? [...e.rows, ...e.cheo] : e.rows
  const [hover, setHover] = useState<number | null>(null)
  const [pinned, setPinned] = useState<number | null>(null)
  const board = [...e.rows, ...e.cheo].some((r) => r.base), current = hover ?? pinned
  return (
    <section className={cn('b-sao border-t border-rule py-5', board && 'b-sao-board')}>
      <header className="flex items-baseline justify-between gap-4">
        <h3 className="flex flex-wrap gap-x-4 gap-y-1 text-[1.1em] leading-snug font-bold text-foreground">
          {e.stars.map((name) => {
            const s = findStar(name)
            return s
              ? <Link key={name} to={`/tra-cuu/${s.id}`} className="inline-flex items-center gap-2 text-foreground! no-underline! hover:text-primary! hover:underline!"><HanhDot h={s.hanh} />{name}</Link>
              : <span key={name}>{name}</span>
          })}
        </h3>
        {!full && <span className="shrink-0 text-xs text-muted-foreground">tr. {e.page}</span>}
      </header>
      <div className={cn('mt-3', board && 'gap-6 @md:flex')}>
        {board && <div className="mb-3 @md:sticky @md:top-20 @md:self-start"><MiniBoard rows={[...e.rows, ...e.cheo]} active={current == null ? null : rows[current]} /></div>}
        <ul className="min-w-0 flex-1 divide-y text-[0.9em] leading-relaxed text-muted-foreground">
          {rows.map((r, i) => (
            <li key={i}>
              {board && r.chi.length ? (
                <button type="button" aria-pressed={pinned === i} onClick={() => setPinned(pinned === i ? null : i)}
                  onPointerEnter={(ev) => ev.pointerType === 'mouse' && setHover(i)} onPointerLeave={() => setHover(null)}
                  className={cn(rowClass, 'transition-colors hover:bg-muted', pinned === i && 'bg-muted')}>
                  <RowBody r={r} />
                </button>
              ) : <div className={rowClass}><RowBody r={r} /></div>}
            </li>
          ))}
          {!full && e.cheo.length > 0 && <li className="px-2 py-2 pl-9 text-sm">Đi cùng {[...new Set(e.cheo.map((r) => r.star))].join(', ')}: đọc ở mục của sao đó.</li>}
        </ul>
      </div>
      {e.phu.map(([phu, nghia]) => (
        <blockquote key={phu} className="mt-3 border-l-3 border-primary pl-4 text-[0.9em] leading-relaxed">
          <p className="font-medium text-primary italic">{phu}</p>
          <p className="text-muted-foreground">{nghia}</p>
        </blockquote>
      ))}
      {e.notes.map((n) => (
        <p key={n} className="mt-3 flex gap-2.5 bg-muted px-3 py-2.5 text-sm leading-relaxed"><Icon name="info" className="mt-0.5 size-4 text-primary" /><span>{n}</span></p>
      ))}
    </section>
  )
}

export function SaoNhomView({ nhom }: { nhom: SaoNhom }) {
  return <div className="@container my-6 border-b border-rule">{nhom.entries.map((e) => <SaoEntryView key={e.name} entry={e} />)}</div>
}
