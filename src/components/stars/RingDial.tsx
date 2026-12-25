/* Vòng 12 sao: chỗ của sao đang xem, hai sao cùng nhóm tam hợp nối thành tam giác. Bấm tên để sang sao khác */
import { Link } from 'react-router'
import { cn } from '@/lib/utils'
import { ringStar, shortName, type ringOf } from './star-kin'

const spot = (i: number, r: number) => { const a = ((i * 30 - 90) * Math.PI) / 180; return [50 + r * Math.cos(a), 50 + r * Math.sin(a)] }

export function RingDial({ ring, at }: NonNullable<ReturnType<typeof ringOf>>) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[25rem]">
      <svg viewBox="0 0 100 100" aria-hidden className="absolute inset-0 size-full">
        <circle cx="50" cy="50" r="41" fill="none" stroke="var(--rule)" strokeWidth=".4" />
        <path d={`M${[at, at + 4, at + 8].map((i) => spot(i, 41).join(' ')).join('L')}Z`} fill="var(--sun)" fillOpacity=".28" stroke="var(--primary)" strokeWidth=".5" />
      </svg>
      <p className="absolute inset-[36%] grid place-items-center text-center text-sm leading-tight font-bold">{ring.name}</p>
      <ol>
        {ring.stars.map((name, i) => {
          const [x, y] = spot(i, 41), s = ringStar(name), on = i === at, mate = (i - at + 12) % 4 === 0
          return (
            <li key={name} className="absolute -translate-1/2" style={{ left: `${x}%`, top: `${y}%` }}>
              {s && <Link to={`/tra-cuu/${s.id}`} aria-current={on ? 'page' : undefined}
                className={cn('grid min-h-11 w-16 place-items-center rounded-[5px] border px-1 text-center text-xs leading-tight font-semibold transition-colors sm:w-20 sm:text-sm', on ? 'border-primary bg-primary text-primary-foreground' : mate ? 'border-primary bg-sun-soft' : 'border-border bg-background text-muted-foreground hover:border-primary hover:text-foreground')}>{shortName(s)}</Link>}
            </li>
          )
        })}
      </ol>
    </div>
  )
}
