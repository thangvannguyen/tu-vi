import { Icon, type IconName } from '@/components/icons'
import { cn } from '@/lib/utils'
import { Caption } from '../ui/display'

const GROUPS: { title: string; icon: IconName; tone: string; stars: [name: string, role: string][] }[] = [
  { title: 'Chính quyền trung ương', icon: 'crown', tone: 'text-jade', stars: [['Tử Vi', 'Tổng thống'], ['Thiên Phủ', 'Phó TT, Tài chính'], ['Thiên Tướng', 'Thừa tướng, Ngoại giao'], ['Liêm Trinh', 'Nội vụ'], ['Vũ Khúc', 'Quốc phòng, Ngoại vụ']] },
  { title: 'Phe đối kháng', icon: 'alert', tone: 'text-bad', stars: [['Phá Quân', 'Thủ lĩnh'], ['Tham Lang', 'Thuyết khách'], ['Thất Sát', 'Vị tướng']] },
  { title: 'Chính quyền địa phương', icon: 'compass', tone: 'text-gold', stars: [['Thái Dương', 'Trùm địa phương'], ['Thái Âm', 'Tư lệnh vùng'], ['Thiên Lương', 'Quân sư'], ['Cự Môn', 'Kẻ bất mãn'], ['Thiên Cơ', 'Người cơ mưu'], ['Thiên Đồng', 'Kẻ ngao du']] },
]

/** 14 chính tinh ví như một triều đình */
export function OrgChart() {
  return (
    <>
      <div className="grid gap-3 @xl:grid-cols-3">
        {GROUPS.map((g) => (
          <div key={g.title} className="space-y-1.5 rounded-lg border bg-card p-3">
            <p className="flex items-center gap-2 pb-1 text-sm font-semibold"><Icon name={g.icon} className={g.tone} />{g.title}</p>
            {g.stars.map(([name, role], i) => (
              <div key={name} className={cn('flex items-center justify-between gap-2 rounded px-2.5 py-1.5 text-sm', i === 0 ? 'bg-panel text-panel-foreground' : 'bg-muted')}>
                <b className="whitespace-nowrap">{name}</b><span className={cn('text-right text-xs', i === 0 ? 'text-panel-muted' : 'text-muted-foreground')}>{role}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
      <Caption>Cách ví von của học giả Đằng Sơn giúp nhớ nhanh “vai trò” của 14 chính tinh.</Caption>
    </>
  )
}
