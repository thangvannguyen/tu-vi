/* Các chặng 10 năm của lá số vừa lập */
import { Container } from '@/components/common'
import { CungPicture } from '@/components/home/cung-art'
import { mod12 } from '@/domain/dia-chi'
import { cungAt } from '@/domain/la-so'
import { cn } from '@/lib/utils'
import type { BirthChart } from './birth'

export function LifeRoad({ laSo, age, isNow }: BirthChart) {
  const road = Array.from({ length: 9 }, (_, i) => { const chi = mod12(laSo.menh + laSo.dir * i); return { from: laSo.palaces[chi].age, cung: cungAt(chi, laSo.menh).name } })
  return (
    <section className="border-t border-rule">
      <Container className="py-10 sm:py-14 wide:py-18">
        <h2 className="text-5xl leading-[.95] font-extrabold text-balance text-primary sm:text-6xl">Đời người là từng chặng 10 năm</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed">Mỗi chặng là một <b className="font-semibold">đại vận</b>, đi qua một cung. Cung ấy quyết định phần lớn tốt xấu trong 10 năm đó. Đây là các chặng của {isNow ? 'một người sinh đúng lúc này' : 'lá số bạn vừa lập'}{age < road[0].from ? `, bắt đầu từ ${road[0].from} tuổi` : ''}.</p>
        <ol className="mt-9 grid grid-cols-3 gap-x-1.5 gap-y-5 md:grid-cols-9 lg:mt-9 wide:mt-12">
          {road.map((p) => {
            const now = age >= p.from && age < p.from + 10
            return (
              <li key={p.from} aria-current={now ? 'step' : undefined} className="relative">
                <span aria-hidden className={cn('mb-2 block h-1.5 wide:mb-3 wide:h-2.5 rounded-full', now ? 'bg-sun' : age >= p.from ? 'bg-primary' : 'bg-border')} />
                <CungPicture cung={p.cung} className={cn('aspect-[4/3] w-full rounded-[6px]', now && 'outline-4 outline-offset-2 outline-sun')} />
                <p className="mt-2 font-heading text-xl leading-none font-extrabold whitespace-nowrap tabular-nums lg:text-2xl wide:text-3xl">{p.from}–{p.from + 9}</p>
                <p className="mt-1 text-sm leading-snug font-medium wide:text-base">{p.cung}</p>
                {now && <p className="mt-1.5 inline-block rounded-full bg-sun px-2.5 py-0.5 text-xs font-bold text-sun-foreground">Đang ở đây</p>}
              </li>
            )
          })}
        </ol>
        <p className="mt-8 text-sm text-muted-foreground">Tuổi tính theo âm lịch: lúc sinh là 1 tuổi, qua Tết thêm 1 tuổi.</p>
      </Container>
    </section>
  )
}
