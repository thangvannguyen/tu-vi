import { CUNG } from '@/domain/la-so'
import { mod12 } from '@/domain/dia-chi'
import type { FigureOptions } from '@/types/content'
import { Caption } from '../ui/display'

/** Tám đại vận đầu của một cuộc đời */
export function Lifeline({ start, dir }: FigureOptions['lifeline']) {
  return (
    <>
      <div className="grid grid-cols-4 gap-1 @lg:grid-cols-8">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="flex flex-col items-center border-t-3 border-panel bg-muted/50 px-1 py-2.5 text-center odd:border-primary">
            <b className="font-bold whitespace-nowrap">{start + i * 10}–{start + i * 10 + 9}</b>
            <span className="text-xs text-muted-foreground">{CUNG[mod12(i * dir)].name}</span>
          </div>
        ))}
      </div>
      <Caption>Ví dụ Mộc tam cục, đi thuận: đại vận đầu tiên bắt đầu từ 3 tuổi tại cung Mệnh, mỗi vận 10 năm rồi chuyển sang cung kế tiếp.</Caption>
    </>
  )
}
