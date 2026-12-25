/* Trang một sao: lá bài khổ lớn, thanh mục dính trên đầu, rồi từ khái quát tới chi tiết từng cung */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Link, useParams } from 'react-router'
import { Container, TextLink } from '@/components/common'
import { Md } from '@/components/content/Md'
import { Icon } from '@/components/icons'
import { StarTile } from '@/components/stars'
import { RingDial } from '@/components/stars/RingDial'
import { MucView } from '@/components/stars/SaoNhapMon'
import { Emblem, Sign } from '@/components/stars/Sign'
import { StarBright } from '@/components/stars/StarBright'
import { StarPalaces } from '@/components/stars/StarPalaces'
import { altName, kinOf, lookOf, ringOf, shortName } from '@/components/stars/star-kin'
import { hasBody, nhapMon } from '@/data/sao-nhap-mon'
import { CUNG_IDS, saoTai } from '@/data/sao-o-cung'
import { CAT_LABEL, CHINH_SCORE, NATURE_LABEL, STARS, chinhTinh, type Star } from '@/data/stars'
import { hanhName } from '@/domain/ngu-hanh'
import { useTitle } from '@/lib/use-title'
import { cn } from '@/lib/utils'
import NotFound from './NotFound'

interface Part { id: string; tab: string; title: string; desc?: ReactNode; body: ReactNode }

/** Thanh mục: mục đang đọc được tô đậm và tự trượt vào giữa */
function Tabs({ parts }: { parts: Part[] }) {
  const [on, setOn] = useState(parts[0].id), row = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const f = () => {
      let now = parts[0].id
      for (const p of parts) if ((document.getElementById(p.id)?.getBoundingClientRect().top ?? Infinity) < 180) now = p.id
      setOn(now)
    }
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [parts])
  useEffect(() => {
    const r = row.current!, b = r.querySelector<HTMLElement>('[aria-current]')
    if (b) r.scrollTo({ left: b.offsetLeft - (r.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' })
  }, [on])
  return (
    <nav aria-label="Các mục trong trang" className="sticky top-14 z-20 border-b border-rule bg-background">
      <Container className="max-sm:px-0">
        <div ref={row} className="deck relative flex gap-6 overflow-x-auto max-sm:px-4">
          {parts.map((p) => (
            <button key={p.id} type="button" aria-current={on === p.id ? 'true' : undefined} onClick={() => document.getElementById(p.id)?.scrollIntoView({ behavior: 'smooth' })}
              className={cn('h-13 shrink-0 border-b-3 pt-0.5 text-sm font-semibold whitespace-nowrap transition-colors', on === p.id ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground')}>{p.tab}</button>
          ))}
        </div>
      </Container>
    </nav>
  )
}

function Hero({ star: s }: { star: Star }) {
  const chinh = chinhTinh(s.id), [bg, ink] = lookOf(s), alt = altName(s), kin = kinOf(s).stars.filter((x) => x.id !== s.id)
  const facts: [string, ReactNode][] = chinh
    ? [['Ngũ hành', chinh.ad], ['Tính chất', NATURE_LABEL[s.nature]], ['Thuộc bộ', chinh.bo], ['Nhóm đẩu', chinh.dau]]
    : [['Ngũ hành', s.hanh ? hanhName(s.hanh) : 'Không có'], ['Tính chất', NATURE_LABEL[s.nature]], ['Phân loại', CAT_LABEL[s.cat]], ['Nhóm', s.group.replaceAll(' · ', ', ')]]
  return (
    <header className="bg-(--card)" style={{ '--card': bg, color: ink } as CSSProperties}>
      <div className="relative overflow-hidden">
      {/* Quỹ đạo quanh biểu tượng, mỗi chấm là một sao cùng bộ */}
      <div aria-hidden className="pointer-events-none absolute -top-8 -right-16 size-64 sm:right-0 sm:size-96 lg:top-1/2 lg:right-[max(2rem,calc(50%-38rem))] lg:size-[31rem] lg:-translate-y-1/2">
        <svg viewBox="-100 -100 200 200" className="star-orbit absolute inset-0 size-full">
          <circle r="66" fill="none" stroke="currentColor" strokeOpacity=".3" strokeWidth=".7" /><circle r="92" fill="none" stroke="currentColor" strokeOpacity=".2" strokeWidth=".7" />
          {kin.slice(0, 11).map((x, i, a) => { const t = (i / a.length) * 2 * Math.PI - 0.6, r = i % 2 ? 92 : 66; return <circle key={x.id} cx={r * Math.cos(t)} cy={r * Math.sin(t)} r="3.4" fill="currentColor" fillOpacity=".5" /> })}
        </svg>
        <Sign star={s} className="absolute inset-[29%] size-[42%] motion-safe:animate-in motion-safe:duration-700 motion-safe:fade-in motion-safe:zoom-in-75 motion-safe:spin-in-6" />
      </div>
      <Container className="relative pt-3">
        <Link to="/tra-cuu" state={{ back: true }} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:underline"><Icon name="left" />Từ điển sao</Link>
        <div className="flex min-h-64 flex-col justify-end pt-32 pb-7 sm:min-h-80 lg:min-h-84 lg:max-w-[38rem] lg:justify-center lg:pt-4">
          <h1 className="text-6xl leading-[.98] font-extrabold text-balance sm:text-[5.5rem]">{shortName(s)}</h1>
          {alt && <p className="mt-2 text-sm font-medium">Còn gọi là {alt}</p>}
          <p className="mt-3 text-xl font-semibold">{chinh ? chinh.role.replace(' — ', ', ') : s.group.replaceAll(' · ', ', ')}</p>
          {chinh && <p className="mt-2 max-w-xl text-lg leading-relaxed">{chinh.analog}</p>}
        </div>
      </Container>
      </div>
      <Container>
        <dl className="grid grid-cols-2 border-t border-current/30 md:grid-cols-4">
          {facts.map(([k, v]) => <div key={k} className="py-3.5 pr-4"><dt className="text-xs opacity-85">{k}</dt><dd className="mt-0.5 font-bold">{v}</dd></div>)}
        </dl>
      </Container>
    </header>
  )
}

const Side = ({ tone, title, children }: { tone: 'jade' | 'bad' | 'sun'; title: string; children: ReactNode }) => (
  <section className={cn('rounded-[6px] p-5 sm:p-6', { jade: 'bg-jade-soft', bad: 'bg-bad-soft', sun: 'bg-sun-soft' }[tone])}>
    <h3 className={cn('flex items-center gap-2 font-bold', { jade: 'text-jade', bad: 'text-bad', sun: 'text-gold' }[tone])}><Icon name={tone === 'jade' ? 'sun' : tone === 'bad' ? 'moon' : 'bulb'} />{title}</h3>
    <p className="mt-2 leading-relaxed">{children}</p>
  </section>
)

function Overview({ star: s }: { star: Star }) {
  const chinh = chinhTinh(s.id), r = ringOf(s)
  if (chinh) return (
    <div className="grid gap-3 md:grid-cols-2">
      <Side tone="jade" title="Khi sáng (Miếu, Vượng, Đắc)">{chinh.bright.replace(/^Sáng: (.)/, (_, c: string) => c.toUpperCase())}</Side>
      <Side tone="bad" title="Khi hãm">{chinh.dark.replace(/^Hãm: (.)/, (_, c: string) => c.toUpperCase())}</Side>
      <div className="md:col-span-2"><Side tone="sun" title="Lưu ý">{chinh.note}</Side></div>
    </div>
  )
  const group = r?.ring.groups[r.at % 4]
  return (
    <>
      <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_auto]">
        <p className="max-w-3xl text-xl leading-relaxed font-medium sm:text-2xl sm:leading-relaxed"><Md x={s.short} /></p>
        {s.score && (
          <dl className="grid grid-cols-2 gap-2 text-center lg:w-72">
            {([['Đắc', s.score.D, 'bg-jade-soft text-jade'], ['Hãm', s.score.H, 'bg-bad-soft text-bad']] as const).map(([k, v, c]) => <div key={k} className={cn('flex flex-col-reverse rounded-[6px] py-4', c)}><dt className="text-sm font-semibold">Điểm khi {k}</dt><dd className="font-heading text-5xl leading-none font-bold">{v}</dd></div>)}
          </dl>
        )}
      </div>
      {r && group && (
        <div className="mt-10 grid items-center gap-x-14 gap-y-6 border-t border-rule pt-8 lg:grid-cols-[minmax(0,25rem)_minmax(0,1fr)]">
          <RingDial ring={r.ring} at={r.at} />
          <div className="max-w-xl">
            <h3 className="text-xl font-bold">Sao thứ {r.at + 1} của {r.ring.name}{r.ring.meanings && `: ${r.ring.meanings[r.at]}`}</h3>
            <p className="mt-1 text-muted-foreground">{r.ring.basis}.</p>
            <p className="mt-4 leading-relaxed"><b>Nhóm {group.name}.</b> {group.text}</p>
            <p className="mt-4"><TextLink to="/hoc/tvnkc/ba-vong-sao">Đọc bài “Ba vòng sao”</TextLink></p>
          </div>
        </div>
      )}
      <p className="mt-8 flex max-w-3xl gap-2.5 text-sm leading-relaxed text-muted-foreground"><Icon name="info" className="mt-0.5 size-4.5 shrink-0" />Mức độ ảnh hưởng của phụ tinh nhỏ hơn chính tinh nhiều; luôn xét cùng chính tinh và các sao đi kèm trong tam phương tứ chính.</p>
    </>
  )
}

function partsOf(s: Star): Part[] {
  const chinh = chinhTinh(s.id), nm = nhapMon(s.name), muc = nm?.muc.filter((m) => !m.cung && hasBody(m)) ?? []
  const pair = !nm || nm.stars.length === 1 ? '' : ` Sách luận chung ${nm.stars.join(', ')}.`
  const kin = kinOf(s), others = kin.stars.filter((x) => x.id !== s.id)
  const parts: (Part | false | undefined)[] = [
    { id: 'tong-quan', tab: 'Tổng quan', title: 'Tổng quan', body: <Overview star={s} /> },
    chinh && { id: 'do-sang', tab: 'Độ sáng', title: 'Độ sáng ở 12 cung', desc: `Điểm theo nhóm ${CHINH_SCORE[chinh.sg].label}. Chọn một mức để thấy các cung ở mức đó.`, body: <StarBright star={chinh} /> },
    muc.length > 0 && { id: 'tinh-chat', tab: 'Tính chất', title: 'Tính chất đầy đủ', desc: `Theo sách “Tử Vi cho người không chuyên”, từ trang ${nm!.page}.${pair}`, body: <div className="border-t border-rule">{muc.map((m) => <MucView key={m.title} muc={m} />)}</div> },
    (nm?.muc.some((m) => m.cung) || !!nm?.rule || CUNG_IDS.some((c) => saoTai(s.name, c).length)) && { id: 'cac-cung', tab: 'Ở từng cung', title: 'Ở từng cung và khi vào hạn', desc: 'Theo “Tử Vi cho người không chuyên” và “Cẩm nang tự học xem Tử Vi”, Quyển 2.', body: <StarPalaces star={s} nm={nm} /> },
    others.length > 0 && { id: 'cung-bo', tab: 'Sao cùng bộ', title: kin.label, body: <div className="grid grid-cols-2 gap-2 sm:gap-2.5 lg:grid-cols-3">{others.map((x) => <StarTile key={x.id} star={x} />)}</div> },
  ]
  return parts.filter((p): p is Part => !!p)
}

function StarView({ star: s }: { star: Star }) {
  const [parts] = useState(() => partsOf(s)), idx = STARS.indexOf(s)
  return (
    <>
      <Hero star={s} />
      <Tabs parts={parts} />
      <Container className="pb-20">
        {parts.map((p) => (
          <section key={p.id} id={p.id} className="scroll-mt-7 pt-10 sm:pt-14">
            <h2 className="text-3xl leading-tight font-bold text-primary sm:text-4xl">{p.title}</h2>
            {p.desc && <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted-foreground">{p.desc}</p>}
            <div className="mt-5">{p.body}</div>
          </section>
        ))}
        <nav aria-label="Sao trước và sau" className="mt-16 grid grid-cols-2 gap-2.5">
          {([[STARS[idx - 1], 'Sao trước'], [STARS[idx + 1], 'Sao sau']] as const).map(([x, label], i) => x
            ? (
              <Link key={label} to={`/tra-cuu/${x.id}`} className={cn('flex min-w-0 items-center gap-3 rounded-[6px] border border-rule p-3 transition-colors hover:bg-sun-soft sm:p-4', i && 'flex-row-reverse text-right')}>
                <Emblem star={x} className="size-11 sm:size-14" />
                <span className="min-w-0"><span className="block text-xs text-muted-foreground">{label}</span><span className="block font-bold sm:text-lg">{shortName(x)}</span></span>
              </Link>
            ) : <span key={label} />)}
        </nav>
      </Container>
    </>
  )
}

export default function StarPage() {
  const { sid = '' } = useParams(), s = STARS.find((x) => x.id === sid)
  useTitle(s?.name)
  return s ? <StarView key={sid} star={s} /> : <NotFound />
}
