import { Link } from 'react-router'
import { Container, LessonSquares, SectionTitle, TextLink } from '@/components/common'
import { HomeChart } from '@/components/home/HomeChart'
import { Icon } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { COURSE_PARTS, COURSES } from '@/data/courses'
import { CHINH, PHU } from '@/data/stars'
import { TOOL_GROUPS, TOOLS } from '@/data/tools'
import { hanhColor, hanhName } from '@/domain/ngu-hanh'
import { Figure } from '@/figures'
import { flatLessons, partLink } from '@/lib/courses'
import { useLast } from '@/lib/store'
import { useTitle } from '@/lib/use-title'
import { cn } from '@/lib/utils'

const FIVE = [
  { n: 'Nhất', t: 'Mệnh', x: 'Tính cách, phúc phần mang theo khi sinh ra.', troi: true },
  { n: 'Nhì', t: 'Vận', x: 'Từng chặng 10 năm thuận hay nghịch.', troi: true },
  { n: 'Tam', t: 'Phong thủy', x: 'Nơi ở sạch, sáng, thông thoáng.' },
  { n: 'Tứ', t: 'Âm đức', x: 'Phúc tích từ việc thiện mỗi ngày.' },
  { n: 'Ngũ', t: 'Độc thư', x: 'Học hỏi, rèn kỹ năng và tư duy.' },
]
const BO = ['Tử Phủ Vũ Tướng', 'Sát Phá Liêm Tham', 'Cơ Nguyệt Đồng Lương', 'Cự Nhật']
const LA = ['Một tấm bản đồ 12 cung và hơn 100 sao, lập từ giờ, ngày, tháng, năm sinh âm lịch và giới tính.', 'Cách nhìn ra điểm mạnh, điểm yếu và những chặng thuận, nghịch của đời người.', 'Công cụ để biết mình, nương theo, rồi cải thiện.']
const KHONG = ['Lời phán chắc chắn về tương lai: phần do mình quyết định vẫn còn khoảng một nửa.', 'Thứ sửa được bằng tiền: không lễ cúng hay lá bùa nào “xóa sao”, “đổi số”.', 'Lý do để lo sợ, buông xuôi hay đổ lỗi cho số phận.']

function Intro() {
  // Đã học dở thì nút chính mở lại đúng bài đó
  const last = useLast(), lastLesson = last ? flatLessons(last.c).find((l) => l.id === last.l) : undefined
  const to = lastLesson ? `/hoc/${last!.c}/${lastLesson.id}` : `/hoc/tvnkc/${flatLessons('tvnkc')[0].id}`
  return (
    <>
      <h1 className="text-[2.75rem] leading-[1.06] font-bold text-balance md:text-5xl lg:text-[clamp(3.5rem,5vw,5.25rem)]">Đọc lá số như đọc bản đồ của chính mình</h1>
      <p className="mt-4 max-w-xl leading-relaxed text-panel-muted lg:text-lg">Khóa nhập môn cho người chưa biết gì: từ “Tử Vi là gì” đến tự chấm điểm từng cung, từng đại vận.</p>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Button variant="sun" size="lg" asChild><Link to={to}>{lastLesson ? `Học tiếp bài ${lastLesson.n}` : 'Bắt đầu bài 1'} <Icon name="right" /></Link></Button>
        <Link to={lastLesson ? `/khoa-hoc/${last!.c}` : '/gioi-thieu'} className="py-2 font-semibold underline decoration-1 underline-offset-4 hover:decoration-2">{lastLesson ? 'Xem mục lục' : 'Tử Vi là gì?'}</Link>
      </div>
    </>
  )
}

export default function Home() {
  useTitle()
  const all = flatLessons('tvnkc')

  return (
    <>
      <section className="bg-panel px-4 pt-10 pb-8 text-panel-foreground md:hidden"><Intro /></section>
      <HomeChart><Intro /></HomeChart>
      <Container><p className="pt-3 text-sm text-muted-foreground">Lá số ví dụ trong sách (nam, tuổi Mậu Tý). Chọn một cung để thấy hai cung tam hợp và cung xung chiếu của nó.</p></Container>

      <Container className="grid gap-x-16 gap-y-8 py-20 sm:py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <SectionTitle>Thử ngay với năm sinh của bạn</SectionTitle>
          <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">Mỗi người có một tuổi Can Chi và một “hành” bản mệnh. Đây là hai điều đầu tiên cần biết khi đọc lá số.</p>
        </div>
        <div className="min-w-0"><Figure name="canChi" /></div>
      </Container>

      <Container className="pb-20 sm:pb-28">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-6">
          <SectionTitle>{all.length} bài, đi từ số 0</SectionTitle>
          <TextLink to="/khoa-hoc/tvnkc">Xem mục lục đầy đủ</TextLink>
        </div>
        {COURSE_PARTS.tvnkc.map((p) => {
          const to = partLink('tvnkc', p)
          return (
            <div key={p.id} className="grid gap-x-10 gap-y-3 border-b py-6 lg:grid-cols-[6rem_minmax(0,1fr)_minmax(0,25rem)]">
              <p className="font-heading text-xl font-semibold text-muted-foreground">{p.no}</p>
              <div>
                <h3 className="text-lg font-bold">{to ? <Link to={to} className="hover:text-primary hover:underline">{p.title}</Link> : p.title}</h3>
                <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
              </div>
              {p.lessons.length ? <LessonSquares cid="tvnkc" part={p} /> : to ? <p><TextLink to={to}>Mở từ điển sao</TextLink></p> : <p className="text-sm text-muted-foreground">Sắp có</p>}
            </div>
          )
        })}
        <h3 className="mt-12 text-2xl font-semibold">Học tiếp sau khóa nhập môn</h3>
        <ul className="mt-4 border-t border-rule">
          {COURSES.filter((c) => c.id !== 'tvnkc').map((c) => (
            <li key={c.id} className="grid gap-x-10 gap-y-1 border-b py-5 lg:grid-cols-[6rem_minmax(0,1fr)_minmax(0,25rem)]">
              <p className="text-muted-foreground">{c.level}</p>
              <p className="text-lg font-bold"><Link to={`/khoa-hoc/${c.id}`} className="hover:text-primary hover:underline">{c.title}</Link></p>
              <p className="text-sm leading-relaxed text-muted-foreground">{flatLessons(c.id).length} bài. {c.desc}</p>
            </li>
          ))}
        </ul>
      </Container>

      <section className="bg-sun text-sun-foreground">
        <Container className="py-16 sm:py-24">
          <h2 className="max-w-4xl text-4xl leading-[1.1] font-bold text-balance sm:text-6xl">Hai phần trời cho, ba phần do mình</h2>
          <ol className="mt-10 grid border-t border-sun-foreground sm:grid-cols-5">
            {FIVE.map((f) => (
              <li key={f.t} className={cn('border-sun-foreground py-4 not-first:border-t sm:p-4 sm:not-first:border-t-0 sm:not-first:border-l', f.troi && 'bg-panel px-4 text-panel-foreground')}>
                <p className="text-sm">{f.n}</p>
                <p className="mt-1 font-heading text-3xl leading-[1.1] font-bold lg:text-4xl">{f.t}</p>
                <p className="mt-2 text-sm leading-relaxed">{f.x}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 max-w-2xl leading-relaxed">Lá số cho thấy rõ hai điều đầu, để biết mình đang cầm gì trong tay và dồn sức vào ba điều sau. <Link to="/hoc/tvnkc/giai-phap-cai-so-toan-dien" className="font-semibold underline underline-offset-4">Đọc bài về cải số</Link></p>
        </Container>
      </section>

      <Container className="py-20 sm:py-28">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-6">
          <SectionTitle>14 chính tinh</SectionTitle>
          <TextLink to="/tra-cuu">Từ điển {CHINH.length + PHU.length} sao</TextLink>
        </div>
        {BO.map((bo) => (
          <div key={bo} className="grid gap-x-10 gap-y-2 border-b py-5 lg:grid-cols-[14rem_minmax(0,1fr)] lg:items-baseline">
            <p className="text-sm text-muted-foreground">Bộ {bo}</p>
            <ul className="flex flex-wrap gap-x-8 gap-y-1">
              {CHINH.filter((s) => s.bo === bo).map((s) => (
                <li key={s.id}><Link to={`/tra-cuu/${s.id}`} title={`Hành ${hanhName(s.hanh)}`} style={{ color: hanhColor(s.hanh) }} className="block py-1 font-heading text-3xl leading-tight font-semibold hover:underline hover:decoration-2 hover:underline-offset-4 sm:text-4xl">{s.name.replace(/ \(.*\)/, '')}</Link></li>
              ))}
            </ul>
          </div>
        ))}
        <p className="mt-4 text-sm text-muted-foreground">Màu chữ là ngũ hành của sao: xám Kim, xanh dương Thủy, xanh lá Mộc, đỏ Hỏa, vàng nâu Thổ.</p>
      </Container>

      <section className="border-t border-rule bg-muted">
        <Container className="py-16 sm:py-24">
          <SectionTitle>{TOOLS.length} công cụ tính sẵn</SectionTitle>
          <div className="mt-8 grid gap-x-12 gap-y-10 md:grid-cols-3">
            {TOOL_GROUPS.map(([g, label]) => (
              <div key={g}>
                <h3 className="border-b border-rule pb-2 font-bold">{label}</h3>
                <ul>{TOOLS.filter((t) => t.group === g).map((t) => <li key={t.id}><Link to={`/cong-cu/${t.id}`} className="flex min-h-12 items-center gap-3 border-b py-2 hover:text-primary hover:underline"><Icon name={t.icon} className="text-primary" />{t.title}</Link></li>)}</ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Container className="py-20 sm:py-28">
        <SectionTitle className="max-w-4xl">Một tấm bản đồ, không phải bản án</SectionTitle>
        <div className="mt-8 grid border border-rule md:grid-cols-2">
          {([['Tử Vi là', LA, 'text-jade'], ['Tử Vi không phải', KHONG, 'text-bad']] as const).map(([title, items, color]) => (
            <div key={title} className="border-rule p-5 not-first:border-t sm:p-8 md:not-first:border-t-0 md:not-first:border-l">
              <h3 className={cn('font-heading text-2xl font-semibold', color)}>{title}</h3>
              <ul className="mt-3 divide-y">{items.map((x) => <li key={x} className="py-3 leading-relaxed">{x}</li>)}</ul>
            </div>
          ))}
        </div>
      </Container>
    </>
  )
}
