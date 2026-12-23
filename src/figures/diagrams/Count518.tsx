import { Fragment } from 'react'
import { Caption } from '../ui/display'

const FACTORS = [['12', 'giờ'], ['30', 'ngày'], ['12', 'tháng'], ['60', 'năm (1 hoa giáp)'], ['2', 'giới tính']]
const Sign = ({ children }: { children: string }) => <span className="text-2xl font-bold text-primary">{children}</span>

/** Phép nhân ra 518.400 lá số */
export function Count518() {
  return (
    <>
      <div className="flex flex-wrap items-center justify-center gap-2 text-center text-xs">
        {FACTORS.map(([n, unit], i) => (
          <Fragment key={unit}>
            {i > 0 && <Sign>×</Sign>}
            <div className="min-w-18 rounded-lg border bg-card px-3 py-2.5"><b className="block text-2xl leading-tight font-bold">{n}</b><span className="text-muted-foreground">{unit}</span></div>
          </Fragment>
        ))}
        <Sign>=</Sign>
        <div className="rounded-lg bg-panel px-4 py-2.5 text-panel-muted"><b className="block text-2xl leading-tight font-bold text-panel-foreground">518.400</b><span>lá số khác nhau</span></div>
      </div>
      <Caption>Hơn 8 tỷ người chỉ có khoảng nửa triệu lá số — nên những người <b>cùng lá số</b> vẫn khác nhau nhờ gia đình, nơi sinh, phúc đức và sự nỗ lực.</Caption>
    </>
  )
}
