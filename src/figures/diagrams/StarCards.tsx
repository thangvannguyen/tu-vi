import { Link } from 'react-router'
import { Icon } from '@/components/icons'
import { CHINH } from '@/data/stars'
import { HANH } from '@/domain/ngu-hanh'

const GROUPS = ['Tử Phủ Vũ Tướng', 'Sát Phá Liêm Tham', 'Cơ Nguyệt Đồng Lương', 'Cự Nhật']

/** 14 chính tinh theo 4 bộ, bấm để mở trang của sao */
export function StarCards() {
  return (
    <div className="space-y-5">
      {GROUPS.map((group) => (
        <section key={group}>
          <p className="mb-2 font-semibold">Bộ {group}</p>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(10.5rem,1fr))] border-t border-l border-rule">
            {CHINH.filter((s) => s.bo === group).map((s) => (
              <Link key={s.id} to={`/tra-cuu/${s.id}`} className="flex flex-col border-r border-b border-rule p-3 text-foreground! no-underline! transition-colors hover:bg-sun-soft">
                <span className="flex items-center justify-between text-xs font-semibold" style={{ color: HANH[s.hanh].color }}><Icon name="star" />{HANH[s.hanh].name}</span>
                <b className="mt-1 font-heading text-xl leading-tight font-bold">{s.name}</b>
                <span className="text-xs text-muted-foreground">{s.role}</span>
                <span className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-foreground/80">{s.bright}</span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
