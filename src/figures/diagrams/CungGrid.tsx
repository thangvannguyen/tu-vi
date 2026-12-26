import { Md } from '@/components/content/Md'
import { Icon } from '@/components/icons'
import { CUNG } from '@/domain/la-so'
import type { FigureOptions } from '@/types/content'

/** 12 cung dạng thẻ; text: nội dung thay cho ý nghĩa mặc định, theo thứ tự cung */
export function CungGrid({ text }: FigureOptions['cungGrid']) {
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(12rem,1fr))] border-t border-l border-rule">
      {CUNG.map((c, i) => (
        <div key={c.name} className="border-r border-b border-rule p-3.5">
          <Icon name={c.icon} className="size-6.5 text-primary" />
          <p className="mt-1.5 text-[calc(0.95rem/var(--k))] font-semibold">{i + 1}. {c.name}</p>
          <p className="mt-1 text-sm leading-relaxed text-foreground/80"><Md x={text?.[i] ?? c.mean} /></p>
        </div>
      ))}
    </div>
  )
}
