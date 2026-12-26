/* Công cụ: đồng hồ 12 con giáp ở đầu trang, mỗi công cụ là một câu hỏi kèm hình; trang con dành trọn bề ngang cho công cụ */
import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { Container } from '@/components/common'
import { Icon } from '@/components/icons'
import { NowClock } from '@/components/tools/NowClock'
import { ToolArt } from '@/components/tools/tool-art'
import { TOOL_GROUPS, TOOLS, type Tool } from '@/data/tools'
import { toLunar } from '@/domain/am-lich'
import { yearInfo } from '@/domain/can-chi'
import { CHI, GIO, hourToChi } from '@/domain/dia-chi'
import { Figure } from '@/figures'
import { useNow } from '@/lib/use-now'
import { useTitle } from '@/lib/use-title'
import { cn } from '@/lib/utils'
import NotFound from './NotFound'

/** Ngày âm lịch của một lúc; từ 23h đã sang giờ Tý ngày hôm sau */
function lunarOf(t: Date) {
  const d = new Date(t.getFullYear(), t.getMonth(), t.getDate() + (t.getHours() === 23 ? 1 : 0))
  return toLunar(d.getDate(), d.getMonth() + 1, d.getFullYear())
}

function ToolList({ tools, cols }: { tools: Tool[]; cols: string }) {
  return (
    <ul className={cn('grid gap-x-6 gap-y-5 sm:grid-cols-2 sm:gap-y-9 lg:gap-x-10 wide:gap-y-12', cols)}>
      {tools.map((t) => (
        <li key={t.id}>
          <Link to={`/cong-cu/${t.id}`} className="group grid h-full grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-x-4 rounded-[8px] outline-offset-6 sm:block">
            <ToolArt id={t.id} className="w-full transition-transform duration-300 ease-out group-hover:-translate-y-1.5 sm:w-36 lg:w-40 wide:w-48" />
            <span className="block sm:mt-3.5 wide:mt-5">
              <span className="block font-heading text-xl leading-[1.05] font-extrabold text-balance decoration-2 underline-offset-4 group-hover:underline lg:text-2xl wide:text-3xl">{t.ask}</span>
              <span className="mt-1 block text-sm text-muted-foreground wide:text-base">{t.title}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function ToolsPage() {
  useTitle('Công cụ')
  const now = useNow(), chi = hourToChi(now.getHours(), now.getMinutes()), l = lunarOf(now)
  return (
    <>
      <section className="overflow-hidden bg-[#1d0519] text-panel-foreground">
        <Container className="grid items-center gap-x-14 gap-y-8 py-7 md:grid-cols-2 md:gap-x-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,29rem)] wide:grid-cols-[minmax(0,1fr)_minmax(0,33rem)] wide:py-12">
          <div>
            <h1 className="text-4xl leading-[1.05] font-bold sm:text-5xl">Công cụ</h1>
            <p className="mt-3 max-w-md leading-relaxed text-panel-muted">{TOOLS.length} công cụ nhỏ, mỗi cái trả lời một câu hỏi. Tất cả tính ngay trên máy của bạn.</p>
            <p className="mt-6 text-lg font-semibold wide:mt-12">Bây giờ là</p>
            <p className="font-heading text-[clamp(3.5rem,7vw,8rem)] leading-[1.05] font-extrabold whitespace-nowrap text-sun">Giờ {CHI[chi]}</p>
            <p className="mt-2 text-lg leading-relaxed">Từ {GIO[chi].text.replace(/\s*[–-]\s*/, ' đến ')}, ngày {l.day} tháng {l.month}{l.leap && ' nhuận'} năm {yearInfo(l.year).name}.</p>
            <Link to="/cong-cu/an-sao" className="mt-7 inline-flex h-13 items-center gap-2.5 rounded-full bg-sun px-7 text-lg font-semibold text-sun-foreground transition-colors hover:bg-[#ffd75c]">Lập lá số<Icon name="right" /></Link>
          </div>
          <NowClock now={now} className="mx-auto w-full max-w-[20rem] md:max-w-[33rem]" />
        </Container>
      </section>
      {TOOL_GROUPS.map(([g, label, note]) => {
        const tools = TOOLS.filter((t) => t.group === g)
        return (
          <section key={g} className="border-b border-rule last:border-b-0">
            <Container className="py-9 sm:py-11 wide:py-16">
              <h2 className="text-5xl leading-[.95] font-extrabold text-balance text-primary sm:text-6xl">{label}</h2>
              <p className="mt-3 mb-6 leading-relaxed sm:mb-8 wide:mb-11 wide:text-lg">{note}</p>
              <ToolList tools={tools} cols="md:grid-cols-4" />
            </Container>
          </section>
        )
      })}
    </>
  )
}

/** Lập lá số thì mở sẵn lá số của lúc này */
function useStart(id: string) {
  const [start] = useState(() => { const t = new Date(), l = lunarOf(t); return { year: l.year, month: l.month, day: l.day, gio: hourToChi(t.getHours(), t.getMinutes()) } })
  return id === 'an-sao' ? start : undefined
}

export function ToolPage() {
  const { tid = '' } = useParams()
  const t = TOOLS.find((x) => x.id === tid), start = useStart(tid)
  useTitle(t?.title)
  if (!t) return <NotFound />
  // Các công cụ kế tiếp trong nhóm, hết thì vòng lại đầu
  const kin = TOOLS.filter((x) => x.group === t.group), i = kin.indexOf(t), near = [...kin.slice(i + 1), ...kin.slice(0, i)].slice(0, 4)
  return (
    <>
      <Container className="pb-16">
        <header className="grid grid-cols-[minmax(0,1fr)_6.5rem] items-end gap-x-6 border-b border-rule pt-6 pb-6 sm:grid-cols-[minmax(0,1fr)_10rem] sm:pb-6 wide:grid-cols-[minmax(0,1fr)_13rem] wide:pt-10">
          <div>
            <Link to="/cong-cu" className="-ml-1 inline-flex min-h-11 items-center gap-1.5 font-semibold text-primary underline-offset-4 hover:underline"><Icon name="left" className="size-4.5" />Công cụ</Link>
            <h1 className="mt-1 text-4xl leading-none font-extrabold text-balance text-primary sm:text-5xl wide:text-6xl">{t.ask}</h1>
          </div>
          <ToolArt id={t.id} className="w-full" />
          <p className="col-span-2 mt-3 max-w-2xl leading-relaxed wide:text-lg sm:col-span-1"><b className="font-semibold">{t.title}.</b> {t.desc}</p>
        </header>
        <div className="max-w-5xl pt-6 wide:pt-9"><Figure key={t.id} name={t.fig} options={start} /></div>
      </Container>
      <nav aria-label="Công cụ khác" className="border-t border-rule">
        <Container className="py-9 sm:py-11 wide:py-16">
          <h2 className="mb-8 text-4xl leading-none font-extrabold text-primary sm:mb-10 sm:text-5xl">Xem tiếp</h2>
          <ToolList tools={near} cols={near.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-4'} />
          <Link to="/cong-cu" className="mt-10 inline-block py-1 font-semibold text-primary underline underline-offset-4 hover:decoration-2">Xem cả {TOOLS.length} công cụ</Link>
        </Container>
      </nav>
    </>
  )
}
