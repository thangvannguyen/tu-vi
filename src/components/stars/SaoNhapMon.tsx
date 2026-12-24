/* Nghĩa đầy đủ của một sao theo sách nhập môn: các mục chung, rồi từng cung */
import { Md } from '@/components/content/Md'
import { Icon } from '@/components/icons'
import type { Muc, SaoNhapMon } from '@/data/sao-nhap-mon'
import { cn } from '@/lib/utils'
import { MAP_TONE } from './sao-tones'

function MucView({ muc: m }: { muc: Muc }) {
  return (
    <section className="@container border-b py-5"><div className={cn('grid gap-x-8 gap-y-2', m.title && '@2xl:grid-cols-[11rem_minmax(0,1fr)]')}>
      {m.title && <h3 className="font-sans text-[1em] leading-snug font-bold text-foreground">{m.title}</h3>}
      <div className="min-w-0 max-w-2xl space-y-2 leading-relaxed">
        {m.ps.map((p) => <p key={p}><Md x={p} /></p>)}
        {m.rows.length > 0 && (
          <ul className="space-y-1.5">
            {m.rows.map((r, i) => {
              const t = MAP_TONE[r.tone]
              return (
                <li key={i} className="grid grid-cols-[1rem_minmax(0,1fr)] gap-x-3">
                  <Icon name={t.icon} className={cn('mt-1.5 size-4', t.text)} />
                  <span><span className="sr-only">{t.label}: </span><b className="font-semibold text-foreground"><Md x={r.cond} />:</b> <Md x={r.text} /></span>
                </li>
              )
            })}
          </ul>
        )}
        {m.phu.map(([phu, nghia]) => (
          <blockquote key={phu} className="border-l-3 border-primary pl-4">
            <p className="font-medium text-primary italic"><Md x={phu} /></p>
            <p className="text-muted-foreground"><Md x={nghia} /></p>
          </blockquote>
        ))}
        {m.notes.map((n) => <p key={n} className="flex gap-2.5 bg-muted px-3 py-2.5 text-sm"><Icon name="info" className="mt-0.5 size-4 text-primary" /><span><Md x={n} /></span></p>)}
      </div>
    </div></section>
  )
}

const hasBody = (m: Muc) => m.ps.length + m.rows.length + m.phu.length + m.notes.length > 0

export function SaoNhapMonView({ sao }: { sao: SaoNhapMon }) {
  const muc = sao.muc.filter(hasBody), cung = muc.filter((m) => m.cung)
  return (
    <>
      {muc.filter((m) => !m.cung).map((m) => <MucView key={m.title} muc={m} />)}
      {cung.length > 0 && (
        <>
          <h3 className="mt-10 border-b border-rule pb-3 text-2xl font-semibold text-foreground">Ở từng cung và ở hạn</h3>
          {sao.rule && <p className="border-b py-5 text-lg leading-relaxed font-medium text-primary"><Md x={sao.rule} /></p>}
          {cung.map((m) => <MucView key={m.title} muc={m} />)}
        </>
      )}
    </>
  )
}
