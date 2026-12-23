import { useState } from 'react'
import { Icon } from '@/components/icons'
import { CHI, hourToChi } from '@/domain/dia-chi'
import { hourRule, isNearBoundary, type Region } from '@/domain/doi-gio'
import { DateField, FieldGrid, SelectField, TimeField } from '../ui/controls'
import { ResultCard } from '../ui/display'

const REGIONS: [Region, string][] = [['nam', 'Miền Nam'], ['bac', 'Miền Bắc']]
const pad = (n: number) => String(n).padStart(2, '0')

/** Có cần trừ giờ sinh trước 1975 không? */
export function DoiGio() {
  const [date, setDate] = useState('1968-05-20')
  const [time, setTime] = useState('06:30')
  const [region, setRegion] = useState<Region>('nam')
  const [clockHour, minute] = time.split(':').map(Number)
  const rule = hourRule(date, region), hour = (clockHour - rule.minus + 24) % 24

  return (
    <>
      <FieldGrid>
        <DateField label="Ngày sinh (dương lịch)" value={date} onChange={setDate} />
        <TimeField label="Giờ sinh trên đồng hồ" value={time} onChange={setTime} />
        <SelectField label="Nơi sinh" options={REGIONS} value={region} onChange={setRegion} />
      </FieldGrid>
      <ResultCard icon="clockrev" title={`${pad(hour)}:${pad(minute)} → giờ ${CHI[hourToChi(hour, minute)]}`}>
        <p>{rule.minus ? <>Giờ đồng hồ trừ <b>{rule.minus}</b> giờ.</> : 'Giữ nguyên giờ đồng hồ.'} {rule.why}</p>
        {(rule.unsure || isNearBoundary(hour, minute)) && (
          <p className="flex gap-2 text-sm text-bad">
            <Icon name="alert" className="mt-0.5 size-4.5" />
            <span>{rule.unsure ? 'Nên xem 2 lá số để đối chiếu.' : 'Giờ sinh sát mốc đổi canh giờ — nên lập lá số cho cả 2 canh giờ liền kề rồi so xem lá nào đúng với quá khứ hơn.'}</span>
          </p>
        )}
      </ResultCard>
    </>
  )
}
