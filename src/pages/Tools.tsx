import { Link, useParams } from 'react-router'
import { Container, PageHeader } from '@/components/common'
import { Icon } from '@/components/icons'
import { TOOL_GROUPS, TOOLS } from '@/data/tools'
import { Figure } from '@/figures'
import { useTitle } from '@/lib/use-title'
import { cn } from '@/lib/utils'
import NotFound from './NotFound'

export function ToolsPage() {
  useTitle('Công cụ')
  return (
    <>
      <PageHeader title="Công cụ" desc="Mỗi công cụ làm đúng một phép tính trong bài học. Mọi tính toán đều chạy trên máy của bạn." />
      <Container className="pb-20">
        {TOOL_GROUPS.map(([g, label]) => (
          <section key={g} className="grid gap-x-12 gap-y-2 border-b border-rule py-10 lg:grid-cols-[16rem_minmax(0,1fr)]">
            <h2 className="text-3xl font-semibold text-primary">{label}</h2>
            <ul className="grid gap-x-10 md:grid-cols-2">
              {TOOLS.filter((t) => t.group === g).map((t) => (
                <li key={t.id} className="border-b">
                  <Link to={`/cong-cu/${t.id}`} className="group flex h-full gap-4 px-2 py-4 transition-colors hover:bg-sun-soft">
                    <Icon name={t.icon} className="mt-0.5 size-6 text-primary" />
                    <span><span className="block font-bold group-hover:text-primary">{t.title}</span><span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{t.desc}</span></span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <p className="py-6 text-muted-foreground"><b className="text-foreground">Đang phát triển:</b> an sao lá số, nhập ngày giờ sinh để tự động lập lá số đầy đủ.</p>
      </Container>
    </>
  )
}

export function ToolPage() {
  const { tid = '' } = useParams()
  const t = TOOLS.find((x) => x.id === tid)
  useTitle(t?.title)
  if (!t) return <NotFound />
  return (
    <Container className="grid gap-x-12 gap-y-16 pb-20 lg:grid-cols-[minmax(0,1fr)_16rem]">
      <div className="min-w-0">
        <header className="border-b border-rule pt-8 pb-6 sm:pt-12">
          <h1 className="text-4xl leading-[1.08] font-bold text-balance text-primary sm:text-6xl">{t.title}</h1>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">{t.desc}</p>
        </header>
        <div className="pt-6"><Figure key={t.id} name={t.fig} /></div>
      </div>
      <nav aria-label="Công cụ khác" className="lg:sticky lg:top-14 lg:max-h-[calc(100svh-3.5rem)] lg:self-start lg:overflow-y-auto lg:pt-12">
        {TOOL_GROUPS.map(([g, label]) => (
          <div key={g} className="mb-6">
            <p className="border-b border-rule pb-2 font-bold">{label}</p>
            {TOOLS.filter((x) => x.group === g).map((x) => (
              <Link key={x.id} to={`/cong-cu/${x.id}`} aria-current={x.id === tid ? 'page' : undefined} className={cn('flex min-h-11 items-center gap-2.5 border-b px-1 py-1.5 text-sm hover:bg-sun-soft lg:min-h-10', x.id === tid && 'bg-sun font-bold text-sun-foreground hover:bg-sun')}>
                <Icon name={x.icon} className="size-4.5" />{x.title}
              </Link>
            ))}
          </div>
        ))}
      </nav>
    </Container>
  )
}
