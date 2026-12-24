import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router'
import { Container, TextLink } from '@/components/common'
import { Md } from '@/components/content/Md'
import { Icon } from '@/components/icons'
import { HanhDot } from '@/components/stars'
import { SaoNhapMonView } from '@/components/stars/SaoNhapMon'
import { nhapMon } from '@/data/sao-nhap-mon'
import { CUNG_IDS, saoTai } from '@/data/sao-o-cung'
import { CAT_LABEL, CHINH_SCORE, NATURE_LABEL, RINGS, STARS, chinhTinh } from '@/data/stars'
import { BRIGHT, BRIGHT_ORDER } from '@/domain/la-so'
import { hanhColor, hanhName } from '@/domain/ngu-hanh'
import { Figure } from '@/figures'
import { BRIGHT_BG } from '@/figures/ui/tones'
import { norm } from '@/lib/text'
import { useTitle } from '@/lib/use-title'
import { cn } from '@/lib/utils'
import NotFound from './NotFound'

function Facts({ items }: { items: [string, ReactNode][] }) {
  return (
    <dl className="grid grid-cols-2 border-b border-rule md:grid-cols-4">
      {items.map(([k, v]) => <div key={k} className="border-border py-4 pr-4 md:not-first:border-l md:not-first:pl-5"><dt className="text-sm text-muted-foreground">{k}</dt><dd className="mt-0.5 font-bold">{v}</dd></div>)}
    </dl>
  )
}
function Row({ title, children }: { title: string; children: ReactNode }) {
  return <section className="grid gap-x-8 gap-y-1 border-b py-5 md:grid-cols-[11rem_minmax(0,1fr)]"><h2 className="font-sans text-base font-bold">{title}</h2><p className="max-w-2xl leading-relaxed">{children}</p></section>
}

export default function StarPage() {
  const { sid = '' } = useParams()
  const idx = STARS.findIndex((x) => x.id === sid), s = STARS[idx]
  useTitle(s?.name)
  if (!s) return <NotFound />
  const chinh = chinhTinh(sid), sc = chinh && CHINH_SCORE[chinh.sg]
  const ring = !chinh ? Object.values(RINGS).find((r) => r.stars.some((x) => norm(x) === norm(s.name.replace(/ \(.*\)/, '')))) : null
  const nm = nhapMon(s.name), pair = nm?.stars.length === 1 ? '' : ` Sách luận chung ${nm?.stars.join(', ')}.`
  const siblings = STARS.filter((x) => x.cat === s.cat), prev = STARS[idx - 1], next = STARS[idx + 1]

  return (
    <>
      <header className="text-on-color" style={{ background: s.hanh ? hanhColor(s.hanh) : 'var(--binh)' }}>
        <Container className="pt-4 pb-8 sm:pb-10">
          <Link to="/tra-cuu" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium hover:underline"><Icon name="left" />Từ điển sao</Link>
          <h1 className="mt-3 text-5xl leading-[1.05] font-bold sm:text-7xl">{s.name}</h1>
          <p className="mt-3 text-lg">{chinh ? chinh.role : s.group}</p>
        </Container>
      </header>
      <Container className="grid gap-x-16 gap-y-12 pb-20 lg:grid-cols-[minmax(0,1fr)_15rem]">
        <div className="min-w-0">
          {chinh ? (
            <>
              <Facts items={[['Ngũ hành', chinh.ad], ['Tính chất', NATURE_LABEL[s.nature]], ['Thuộc bộ', chinh.bo], ['Nhóm đẩu', chinh.dau]]} />
              <p className="border-b py-8 text-2xl leading-relaxed font-medium text-primary">{chinh.analog}</p>
              <Row title="Khi sáng (Miếu, Vượng, Đắc)">{chinh.bright}</Row>
              <Row title="Khi hãm">{chinh.dark}</Row>
              <Row title="Lưu ý">{chinh.note}</Row>
              <h2 className="mt-14 text-3xl font-semibold text-primary">Độ sáng theo 12 cung</h2>
              <div className="mt-5"><Figure key={sid} name="brightLookup" options={{ star: sid }} /></div>
              {sc && (
                <>
                  <h2 className="mt-14 text-3xl font-semibold text-primary">Điểm theo độ sáng</h2>
                  <p className="mt-1 text-sm text-muted-foreground">Áp dụng cho nhóm {sc.label}</p>
                  <div className="mt-4 grid grid-cols-5 text-center">
                    {BRIGHT_ORDER.map((k) => (
                      <div key={k} className={cn('px-1 py-4 text-on-color', BRIGHT_BG[k])}><p className="font-heading text-4xl leading-tight font-bold">{sc[k] ?? '—'}</p><p className="text-xs sm:text-sm">{BRIGHT[k].name}</p></div>
                    ))}
                  </div>
                </>
              )}
            </>
          ) : (
            <>
              <Facts items={[['Ngũ hành', s.hanh ? hanhName(s.hanh) : '—'], ['Tính chất', NATURE_LABEL[s.nature]], ['Phân loại', CAT_LABEL[s.cat]], s.score ? ['Điểm khi chấm', `Đắc ${s.score.D}, Hãm ${s.score.H}`] : ['Nhóm', s.group.split('·')[0]]]} />
              <p className="border-b py-8 text-xl leading-relaxed sm:text-2xl sm:leading-relaxed"><Md x={s.short} /></p>
              {ring && <Row title={`Thuộc ${ring.name}`}>{ring.basis}. <TextLink to="/hoc/tvnkc/ba-vong-sao">Đọc bài “Ba vòng sao”</TextLink></Row>}
              <Row title="Khi luận giải">Mức độ ảnh hưởng của phụ tinh nhỏ hơn chính tinh nhiều; luôn xét cùng chính tinh và các sao đi kèm trong tam phương tứ chính.</Row>
            </>
          )}
          {nm && (
            <>
              <h2 className="mt-14 text-3xl font-semibold text-primary">Tính chất đầy đủ</h2>
              <p className="mt-1 border-b border-rule pb-4 text-sm leading-relaxed text-muted-foreground">
                Theo sách “Tử Vi cho người không chuyên”, từ trang {nm.page}.{pair} Khi xem hạn, sao trong cung chỉ là phần Nhân Hòa, khoảng 30%; Thiên Thời chiếm 60%, Địa Lợi 10%.
              </p>
              <SaoNhapMonView key={sid} sao={nm} />
            </>
          )}
          {CUNG_IDS.some((c) => saoTai(s.name, c).length) && (
            <>
              <h2 className="mt-14 text-3xl font-semibold text-primary">Vị trí tốt xấu ở từng cung</h2>
              <p className="mt-1 text-sm text-muted-foreground">Theo sách “Cẩm nang tự học xem Tử Vi”, Quyển 2, chi tiết hơn về vị trí. Chạm vào một dòng để thấy vị trí trên lá số.</p>
              <div className="mt-5"><Figure key={sid} name="saoOCung" options={{ star: sid, fixed: true }} /></div>
            </>
          )}
          <nav aria-label="Sao trước và sau" className="mt-14 flex divide-x divide-rule border border-rule">
            {prev ? <Link to={`/tra-cuu/${prev.id}`} className="flex flex-1 items-center gap-3 p-4 font-bold hover:bg-sun-soft"><Icon name="left" />{prev.name}</Link> : null}
            {next ? <Link to={`/tra-cuu/${next.id}`} className="flex flex-1 items-center justify-end gap-3 p-4 text-right font-bold hover:bg-sun-soft">{next.name}<Icon name="right" /></Link> : null}
          </nav>
        </div>
        <aside className="lg:sticky lg:top-14 lg:max-h-[calc(100svh-3.5rem)] lg:self-start lg:overflow-y-auto lg:pt-6">
          <p className="border-b border-rule pb-2 font-bold">{CAT_LABEL[s.cat]}</p>
          <ul className="grid grid-cols-2 gap-x-6 sm:grid-cols-3 lg:grid-cols-1">
            {siblings.map((x) => <li key={x.id}><Link to={`/tra-cuu/${x.id}`} aria-current={x.id === sid ? 'page' : undefined} className={cn('flex min-h-10 items-center gap-2.5 border-b px-1 py-1.5 text-sm hover:bg-sun-soft', x.id === sid && 'bg-sun font-bold text-sun-foreground hover:bg-sun')}><HanhDot h={x.hanh} />{x.name}</Link></li>)}
          </ul>
        </aside>
      </Container>
    </>
  )
}
