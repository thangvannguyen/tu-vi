import { Icon, type IconName } from '@/components/icons'
import { Caption } from '../ui/display'

const LAYERS: { name: string; text: string; width: number; icon: IconName }[] = [
  { name: 'Số mệnh', text: 'Cả cuộc đời — đọc qua cung Mệnh, Thân và 12 cung', width: 100, icon: 'star' },
  { name: 'Đại vận', text: '10 năm một lần đổi', width: 84, icon: 'layers' },
  { name: 'Tiểu vận', text: '1 năm', width: 66, icon: 'calendar' },
  { name: 'Nguyệt vận', text: '1 tháng', width: 48, icon: 'moon' },
  { name: 'Nhật vận', text: '1 ngày', width: 36, icon: 'sun' },
  { name: 'Thời vận', text: '1 canh giờ (2 tiếng)', width: 32, icon: 'clock' },
]

/** Các tầng vận, từ cả đời đến từng canh giờ */
export function VanLayers() {
  return (
    <>
      <div className="flex flex-col items-center gap-2 text-center">
        {LAYERS.map((l, i) => (
          <div key={l.name} className="flex w-full flex-col items-center">
            <div className="flex min-w-fit items-center justify-center gap-2 rounded px-3 py-2 text-sm whitespace-nowrap text-panel-foreground" style={{ width: `${l.width}%`, background: `color-mix(in srgb, var(--panel) ${100 - i * 15}%, #8a2c70)` }}><Icon name={l.icon} className="text-sun" /><b>{l.name}</b></div>
            <span className="mt-0.5 text-sm text-muted-foreground">{l.text}</span>
          </div>
        ))}
      </div>
      <Caption>Vận lớn bao trùm vận nhỏ: đại vận đẹp thì năm xấu cũng nhẹ đi, đại vận xấu thì năm đẹp cũng kém đi.</Caption>
    </>
  )
}
