/* Dựng các khối nội dung bài học (đoạn văn, ghi chú, bảng, sơ đồ, thẻ, các bước...) */
import { Link } from 'react-router'
import { Icon, type IconName } from '@/components/icons'
import { SaoNhomView } from '@/components/stars/SaoOCung'
import { SaoNhapMonView } from '@/components/stars/SaoNhapMon'
import { nhapMon } from '@/data/sao-nhap-mon'
import { SAO_O_CUNG } from '@/data/sao-o-cung'
import { Figure } from '@/figures'
import { numbered } from '@/lib/lesson-blocks'
import { plainText } from '@/lib/text'
import { cn } from '@/lib/utils'
import type { Block, CardTone, NoteTone } from '@/types/content'
import { Md } from './Md'

const paras = (x: string | string[] = []) => (Array.isArray(x) ? x : [x])

const NOTE: Record<NoteTone, { box: string; text: string; icon: IconName }> = {
  info: { box: 'bg-muted', text: 'text-primary', icon: 'info' },
  tip: { box: 'bg-sun-soft', text: 'text-gold', icon: 'bulb' },
  warn: { box: 'bg-bad-soft', text: 'text-bad', icon: 'alert' },
  key: { box: 'bg-jade-soft', text: 'text-jade', icon: 'target' },
  heart: { box: 'bg-muted', text: 'text-primary', icon: 'heart' },
  quote: { box: 'bg-muted', text: 'text-muted-foreground', icon: 'quote' },
}
const CARD_TEXT: Record<CardTone, string> = { gold: 'text-gold', jade: 'text-jade', red: 'text-bad', blue: 'text-thuy' }

function List({ items, ordered }: { items: string[]; ordered?: boolean }) {
  if (ordered) {
    return (
      <ol className="my-5 space-y-2.5">
        {items.map((it, i) => (
          <li key={i} className="flex gap-3">
            <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded bg-muted text-xs font-semibold text-muted-foreground">{i + 1}</span>
            <span className="min-w-0"><Md x={it} /></span>
          </li>
        ))}
      </ol>
    )
  }
  return (
    <ul className="my-5 space-y-2.5">
      {items.map((it, i) => (
        <li key={i} className="flex gap-3">
          <span className="mt-[0.7em] size-1.5 shrink-0 bg-primary" />
          <span className="min-w-0"><Md x={it} /></span>
        </li>
      ))}
    </ul>
  )
}

function BlockView({ b, headingId, figNo }: { b: Block; headingId?: string; figNo?: number }) {
  switch (b.t) {
    case 'p':
      return <p className="my-5"><Md x={b.x} /></p>
    case 'lead':
      return <p className="my-6 text-lg leading-relaxed text-foreground/90 sm:text-xl sm:leading-relaxed"><Md x={b.x} /></p>
    case 'h': {
      return <h2 id={headingId} className="mt-16 mb-4 scroll-mt-24 text-[1.75rem] leading-[1.15] font-semibold text-balance text-foreground sm:text-4xl"><Md x={b.x} /></h2>
    }
    case 'h3':
      return <h3 className="mt-9 mb-3 text-lg font-bold text-foreground"><Md x={b.x} /></h3>
    case 'ul':
      return <List items={b.items} />
    case 'ol':
      return <List items={b.items} ordered />
    case 'note': {
      const tone = NOTE[b.tone ?? 'info']
      return (
        <aside className={cn('my-7 flex gap-3.5 rounded p-4 sm:p-5', tone.box)}>
          <Icon name={b.i ?? tone.icon} className={cn('mt-0.5 size-5', tone.text)} />
          <div className="min-w-0 flex-1 text-[0.98rem] leading-relaxed [&>p+p]:mt-2">
            {b.title && <p className="mb-1 font-semibold text-foreground"><Md x={b.title} /></p>}
            {paras(b.x).map((p, i) => <p key={i}><Md x={p} /></p>)}
            {b.items && <div className="-my-3"><List items={b.items} /></div>}
          </div>
        </aside>
      )
    }
    case 'quote':
      return (
        <blockquote className="my-10 border-y border-rule py-6">
          {paras(b.x).map((p, i) => <p key={i} className="text-xl leading-relaxed font-medium text-primary sm:text-2xl sm:leading-relaxed"><Md x={p} /></p>)}
          {b.by && <cite className="mt-3 block text-sm not-italic text-muted-foreground">— <Md x={b.by} /></cite>}
        </blockquote>
      )
    case 'example':
      return (
        <div className="my-7 border border-rule p-4 sm:p-5">
          <p className="mb-2 flex items-center gap-2 font-semibold text-foreground"><Icon name={b.i || 'user'} className="text-primary" /><Md x={b.title || 'Ví dụ'} /></p>
          <div className="text-[0.98rem] leading-relaxed [&>p+p]:mt-2">
            {paras(b.x).map((p, i) => <p key={i}><Md x={p} /></p>)}
            {b.items && <div className="-my-3"><List items={b.items} /></div>}
          </div>
        </div>
      )
    case 'fig':
      return (
        <figure className={cn('my-10 border-t-3 border-b border-rule pt-3 pb-5', b.wide && 'xl:-mx-10')}>
          {b.title && (
            <figcaption className="mb-4 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-[0.95rem] font-semibold text-foreground">
              <span className="font-heading text-lg leading-none font-semibold text-primary">Hình {figNo}</span>
              <Md x={b.title} />
            </figcaption>
          )}
          <Figure name={b.d} options={b.o} />
          {b.cap && <p className="mt-4 text-sm leading-relaxed text-muted-foreground"><Md x={b.cap} /></p>}
        </figure>
      )
    case 'table': {
      const { head } = b, stack = head.length >= 3
      return (
        <div className="my-7">
          {b.cap && <p className="mb-2 text-sm font-semibold text-foreground"><Md x={b.cap} /></p>}
          <div className="overflow-x-auto border-y border-rule">
            <table className={cn('w-full border-collapse text-[0.95rem]', stack && 'rtable')}>
              <thead className="border-b border-rule bg-muted">
                <tr>{head.map((h, i) => <th key={i} className="px-4 py-2.5 text-left text-sm font-semibold text-foreground"><Md x={h} /></th>)}</tr>
              </thead>
              <tbody>
                {b.rows.map((r, i) => (
                  <tr key={i} className="align-top not-first:border-t">
                    {r.map((c, j) => <td key={j} data-label={plainText(head[j] ?? '')} className="px-4 py-3 leading-relaxed"><Md x={String(c)} /></td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )
    }
    case 'cards': {
      const cols = b.cols ?? 3
      const grid = cols <= 2 ? 'sm:grid-cols-2' : cols === 3 ? 'sm:grid-cols-3' : 'grid-cols-2 sm:grid-cols-3'
      return (
        <div className={cn('my-7 grid gap-x-6 gap-y-5', grid)}>
          {b.items.map((c, i) => (
            <div key={i} className="border-t border-rule pt-3">
              {c.i && <Icon name={c.i} className={cn('mb-2.5 size-6', CARD_TEXT[c.tone ?? 'gold'])} />}
              <p className="font-semibold leading-snug text-foreground"><Md x={c.t} /></p>
              {c.x && <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground"><Md x={c.x} /></p>}
            </div>
          ))}
        </div>
      )
    }
    case 'steps':
      return (
        <ol className="relative my-8 space-y-6 before:absolute before:top-2 before:bottom-2 before:left-[0.9rem] before:w-px before:bg-border">
          {b.items.map((s, i) => (
            <li key={i} className="relative flex gap-4">
              <span className="relative z-10 grid size-7 shrink-0 place-items-center rounded bg-primary text-xs font-semibold text-primary-foreground ring-4 ring-background">{(b.start ?? 1) + i}</span>
              <div className="min-w-0 pt-0.5">
                <p className="font-semibold text-foreground"><Md x={s.t} /></p>
                {s.x && <p className="mt-1 text-[0.98rem] leading-relaxed text-muted-foreground"><Md x={s.x} /></p>}
              </div>
            </li>
          ))}
        </ol>
      )
    case 'compare':
      return (
        <div className="my-7 grid border border-rule sm:grid-cols-2">
          {b.cols.map((c, i) => (
            <div key={i} className="border-rule p-4 not-first:border-t sm:p-5 sm:not-first:border-t-0 sm:not-first:border-l">
              <p className="mb-1 flex items-center gap-2 font-semibold text-foreground">{c.i && <Icon name={c.i} className={CARD_TEXT[c.tone ?? 'gold']} />}<Md x={c.t} /></p>
              <div className="-my-2 text-[0.98rem]"><List items={c.items} /></div>
            </div>
          ))}
        </div>
      )
    case 'kv':
      return (
        <dl className="my-7 divide-y border-y border-rule">
          {b.items.map(([term, text], i) => (
            <div key={i} className="grid gap-1 py-3 sm:grid-cols-[12rem_1fr] sm:gap-4">
              <dt className="font-semibold text-foreground"><Md x={term} /></dt>
              <dd className="text-muted-foreground"><Md x={text} /></dd>
            </div>
          ))}
        </dl>
      )
    case 'sao':
      return <SaoNhomView nhom={SAO_O_CUNG[b.cung].nhom[b.nhom]} />
    case 'saoNm': {
      const sao = nhapMon(b.star)
      return sao ? <div className="my-7 border-t border-rule"><SaoNhapMonView sao={sao} /></div> : null
    }
    case 'link': {
      const internal = b.href.startsWith('#/')
      const inner = (
        <>
          <span className="grid size-11 shrink-0 place-items-center rounded bg-sun text-sun-foreground"><Icon name={b.i || 'right'} /></span>
          <span className="min-w-0 flex-1">
            <span className="block font-semibold text-foreground">{b.title}</span>
            {b.x && <span className="mt-0.5 block text-sm text-muted-foreground"><Md x={b.x} /></span>}
          </span>
          <Icon name="chev" className="size-5 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
        </>
      )
      const cls = 'group my-6 flex items-center gap-4 border border-rule p-4 no-underline! transition-colors hover:bg-sun-soft'
      return internal ? <Link to={b.href.slice(1)} className={cls}>{inner}</Link> : <a href={b.href} className={cls}>{inner}</a>
    }
  }
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return numbered(blocks).map((props, i) => <BlockView key={i} {...props} />)
}
