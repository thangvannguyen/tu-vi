import { Icon, type IconName } from '@/components/icons'
import { Caption } from '../ui/display'

const INPUTS: [IconName, string][] = [['clock', 'Giờ sinh'], ['calendar', 'Ngày sinh'], ['moon', 'Tháng sinh'], ['cycle', 'Năm sinh'], ['users', 'Giới tính']]

/** Từ 5 dữ kiện đến lá số */
export function Inputs5() {
  return (
    <>
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        {INPUTS.map(([icon, label]) => (
          <div key={label} className="flex min-w-23 flex-col items-center gap-1.5 rounded-lg border bg-card p-3 text-sm font-semibold"><Icon name={icon} className="size-6.5 text-primary" />{label}</div>
        ))}
        <Icon name="right" className="size-7 text-primary" />
        <div className="flex flex-col items-center rounded-lg bg-panel px-5 py-4 text-panel-foreground"><Icon name="grid" className="size-10 text-sun" /><b>Lá số Tử Vi</b><span className="text-sm text-panel-muted">12 cung · 111 sao</span></div>
      </div>
      <Caption>Ngày – tháng – năm đều tính theo <b>Âm lịch</b>; năm sinh được đổi sang Can Chi (ví dụ Giáp Tý).</Caption>
    </>
  )
}
