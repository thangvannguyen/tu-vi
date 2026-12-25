/* Trang một sao: lá bài khổ lớn, thanh mục dính trên đầu, rồi từ khái quát tới chi tiết từng cung */
import { useState, type CSSProperties, type ReactNode } from 'react'
import { Link, useParams } from 'react-router'
import { Container, TextLink } from '@/components/common'
import { SectionTabs } from '@/components/SectionTabs'
import { Md } from '@/components/content/Md'
import { Icon } from '@/components/icons'
import { RingDial } from '@/components/stars/RingDial'
import { ReadBlock } from '@/components/stars/ReadBlock'
import { Emblem, Sign } from '@/components/stars/Sign'
import { StarBright } from '@/components/stars/StarBright'
import { StarPoster } from '@/components/stars/StarBands'
import { casesOf, isEmpty, palacesOf } from '@/components/stars/palace-cases'
import { StarChart } from '@/components/stars/StarChart'
import { StarPalaces } from '@/components/stars/StarPalaces'
import { altName, kinOf, lookOf, ringOf, shortName } from '@/components/stars/star-kin'
import { cauPhuCua, type CauPhu } from '@/data/cau-phu'
import { hasBody, nhapMon, type Muc } from '@/data/sao-nhap-mon'
import { saoName } from '@/data/sao-goi-tat'
import { CAT_LABEL, CHINH_SCORE, NATURE_LABEL, STARS, chinhTinh, type Star } from '@/data/stars'
import { hanhName } from '@/domain/ngu-hanh'
import { useTitle } from '@/lib/use-title'
import { cn } from '@/lib/utils'
import NotFound from './NotFound'

/* Hai mục đang tạm ẩn: chi tiết đã có trong sách, trang này chỉ giữ ý chính. Đổi thành true để hiện lại */
const SHOW: Record<'tungCung' | 'cauPhu', boolean> = { tungCung: false, cauPhu: false }

interface Part { id: string; tab: string; title: string; desc?: ReactNode; body: ReactNode }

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

const Traits = ({ muc, me }: { muc: Muc[]; me: string }) => muc.map((m) => (
  <section key={m.title} className="border-t border-rule py-7 lg:grid lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-x-12 lg:py-9">
    <h3 className="mb-4 font-heading text-2xl leading-none font-extrabold text-primary lg:text-3xl">{m.title || 'Khái quát'}</h3>
    <ReadBlock x={{ lead: m.ps, cases: casesOf(m.rows), notes: m.notes, phu: m.phu }} me={me} more />
  </section>
))

function CauPhuList({ list, me }: { list: CauPhu[]; me: string }) {
  return (
    <>
      <div className="gap-x-10 sm:columns-2 lg:columns-3">
        {list.map((c) => (
          <blockquote key={c.muc + c.phu} className="break-inside-avoid border-t border-rule py-4 leading-relaxed">
            <p className="text-sm font-semibold text-muted-foreground">{c.muc.split(', ').includes(me) ? '' : `${c.muc}: `}<Md x={c.cung} /></p>
            <p className="mt-1 text-[1.0625rem] leading-snug font-bold text-primary">“<Md x={c.phu} />”</p>
            <p className="mt-1.5"><Md x={c.nghia} /></p>
          </blockquote>
        ))}
      </div>
      <p className="mt-6"><TextLink to="/hoc/cntv-q2/doc-cau-phu">Học cách đọc câu phú</TextLink></p>
    </>
  )
}

function partsOf(s: Star): Part[] {
  const chinh = chinhTinh(s.id), nm = nhapMon(s.name), muc = nm?.muc.filter((m) => !m.cung && hasBody(m)) ?? []
  const pair = !nm || nm.stars.length === 1 ? '' : `Luận chung cho ${nm.stars.join(', ')}.`
  const cung = palacesOf(s, nm), general = nm?.muc.filter((m) => m.title === 'Ở các cung') ?? []
  const here: CauPhu[] = cung.flatMap((p) => p.phu.map(([phu, nghia]) => ({ muc: saoName(s.name), cung: p.name === 'Hạn' ? 'Vào hạn' : `Ở ${p.name}`, phu, nghia, lesson: '', sao: new Set<string>() })))
  const phu = [...here, ...cauPhuCua(saoName(s.name), here.map((c) => c.phu))], kin = kinOf(s), others = kin.stars.filter((x) => x.id !== s.id)
  const parts: (Part | false | undefined)[] = [
    { id: 'tong-quan', tab: 'Tổng quan', title: 'Tổng quan', body: <Overview star={s} /> },
    (!!nm?.rule || general.length > 0 || cung.some((p) => !isEmpty(p))) && {
      id: 'nhin-chung', tab: 'Các cung', title: cung.filter((p) => !isEmpty(p)).length > 6 ? 'Nhìn một lượt 12 cung' : 'Ở các cung', desc: 'Các ý chính của sao ở từng cung.',
      body: (
        <>
          {[nm?.rule, ...general.flatMap((m) => [...m.ps, ...m.rows.map((r) => `**${r.cond}:** ${r.text}`), ...m.notes])].map((x) => x && <p key={x} className="mb-5 max-w-3xl border-l-3 border-sun pl-4 text-lg leading-relaxed font-medium"><Md x={x} /></p>)}
          <StarChart star={s} about={chinh?.analog ?? s.short} palaces={cung} />
        </>
      ),
    },
    chinh && { id: 'do-sang', tab: 'Độ sáng', title: 'Độ sáng ở 12 cung', desc: `Sáng thì nghiêng về mặt tốt, hãm thì nghiêng về mặt xấu. Điểm theo nhóm ${CHINH_SCORE[chinh.sg].label}. Chọn một mức để thấy các cung ở mức đó.`, body: <StarBright star={chinh} /> },
    muc.length > 0 && { id: 'tinh-chat', tab: 'Tính chất', title: 'Tính chất', desc: pair, body: <Traits muc={muc} me={shortName(s)} /> },
    SHOW.tungCung && cung.some((p) => !isEmpty(p)) && { id: 'cac-cung', tab: 'Đọc từng cung', title: 'Đọc từng cung', desc: 'Gộp từ “Tử Vi cho người không chuyên” và “Cẩm nang tự học xem Tử Vi”.', body: <StarPalaces star={s} palaces={cung} /> },
    SHOW.cauPhu && phu.length > 0 && { id: 'cau-phu', tab: 'Câu phú', title: `${phu.length} câu phú`, desc: 'Câu vè người xưa đặt để nhớ. Câu nào cũng kèm điều kiện, đừng tách ra đọc riêng.', body: <CauPhuList list={phu} me={saoName(s.name)} /> },
    others.length > 0 && { id: 'cung-bo', tab: 'Sao cùng bộ', title: kin.label, body: <div className="grid grid-cols-3 gap-x-1 gap-y-4 sm:-mx-3 sm:grid-cols-4 lg:grid-cols-6">{others.map((x) => <StarPoster key={x.id} star={x} />)}</div> },
  ]
  return parts.filter((p): p is Part => !!p)
}

function StarView({ star: s }: { star: Star }) {
  const [parts] = useState(() => partsOf(s)), idx = STARS.indexOf(s)
  return (
    <>
      <Hero star={s} />
      <SectionTabs parts={parts} />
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
