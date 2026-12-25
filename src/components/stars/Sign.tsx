/* Biểu tượng của sao, một màu mực (currentColor); phần khoét lấy màu nền ở --card.
   Sao nào cũng có hình riêng: chính tinh theo vai, phụ tinh ở PhuSign. */
import type { ReactNode } from 'react'
import type { Star } from '@/data/stars'
import { cn } from '@/lib/utils'
import { PhuSign } from './PhuSign'
import { lookOf } from './star-kin'

const ray = (r1: number, r2: number, n: number) => Array.from({ length: n }, (_, i) => { const a = (i * 2 * Math.PI) / n; return `M${(50 + r1 * Math.cos(a)).toFixed(1)} ${(50 + r1 * Math.sin(a)).toFixed(1)}L${(50 + r2 * Math.cos(a)).toFixed(1)} ${(50 + r2 * Math.sin(a)).toFixed(1)}` }).join('')

/** Biểu tượng theo vai của từng sao, một màu mực (currentColor) */
const SIGN: Record<string, ReactNode> = {
  'tu-vi': <path d="M12 78V34L32 54L50 20L68 54L88 34V78ZM12 84H88V92H12Z" fill="currentColor" />,
  'thien-phu': <><path d="M10 40L50 12L90 40V46H10ZM16 52H84V90H16Z" fill="currentColor" /><circle cx="50" cy="70" r="12" fill="var(--card)" /><path d="M46 66h8v8h-8z" fill="currentColor" /></>,
  'vu-khuc': <><circle cx="50" cy="50" r="40" fill="currentColor" /><circle cx="50" cy="50" r="33" fill="none" stroke="var(--card)" strokeWidth="2.500" /><path d="M37 37H63V63H37Z" fill="var(--card)" /></>,
  'thien-tuong': <><path d="M36 10H64V34H78V58H22V34H36ZM14 64H86V90H14Z" fill="currentColor" /><path d="M24 73H76M24 81H76" stroke="var(--card)" strokeWidth="3.500" /></>,
  'thien-co': <><path d={ray(30, 45, 12)} stroke="currentColor" strokeWidth="9" /><circle cx="50" cy="50" r="33" fill="currentColor" /><circle cx="50" cy="50" r="12" fill="var(--card)" /></>,
  'thai-am': <><path d="M64 10A36 36 0 1 0 86 58A30 30 0 1 1 64 10Z" fill="currentColor" /><path d="M20 90q8 -7 15 0t15 0t15 0t15 0" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" /></>,
  'thien-dong': <><path d="M50 88C24 88 8 70 6 50C22 50 34 58 40 66C30 48 34 26 50 10C66 26 70 48 60 66C66 58 78 50 94 50C92 70 76 88 50 88Z" fill="currentColor" /><path d="M50 26V82M40 66L50 84L60 66" stroke="var(--card)" strokeWidth="3" fill="none" /></>,
  'thien-luong': <><path d="M50 8C76 12 92 30 94 50H6C8 30 24 12 50 8Z" fill="currentColor" /><path d="M6 50v12M23 50v8M77 50v8M94 50v12M50 50V94" stroke="currentColor" strokeWidth="5" strokeLinecap="round" /><path d="M50 12C40 24 34 38 34 50M50 12C60 24 66 38 66 50" stroke="var(--card)" strokeWidth="3" fill="none" /></>,
  'that-sat': <path d="M50 4L59 20V62H41V20ZM24 62H76V71H24ZM45 71H55V88H45ZM50 86a6 6 0 1 1 0 12a6 6 0 0 1 0 -12Z" fill="currentColor" />,
  'pha-quan': <path d="M6 88C6 48 28 14 62 14C82 14 94 28 92 44C86 34 72 32 66 42C60 54 72 64 84 60C78 74 60 76 50 66C46 76 54 88 66 88Z" fill="currentColor" />,
  'liem-trinh': <><path d="M52 6C58 26 82 36 80 62C79 82 66 94 50 94S21 82 20 62C19 46 30 40 34 26C42 32 44 38 44 44C52 34 54 20 52 6Z" fill="currentColor" /><path d="M50 88C38 88 36 74 50 58C64 74 62 88 50 88Z" fill="var(--card)" /></>,
  'tham-lang': <>{[0, 72, 144, 216, 288].map((a) => <path key={a} d="M50 50C34 38 36 14 50 8C64 14 66 38 50 50Z" fill="currentColor" transform={`rotate(${a} 50 50)`} />)}<circle cx="50" cy="50" r="9" fill="var(--card)" /><circle cx="50" cy="50" r="4" fill="currentColor" /></>,
  'cu-mon': <><path d="M4 22H96V34H4ZM12 40H88V48H12ZM16 48H28V94H16ZM72 48H84V94H72Z" fill="currentColor" /><path d="M34 54H48V94H34ZM52 54H66V94H52Z" fill="currentColor" opacity=".55" /></>,
  'thai-duong': <><circle cx="50" cy="50" r="24" fill="currentColor" /><path d={ray(32, 47, 16)} stroke="currentColor" strokeWidth="5" strokeLinecap="round" /></>,
}

const cut = 'var(--card)', ink = 'currentColor'
/** Hai cánh cửa: Tuần khép hờ, Triệt đóng chặt */
const DOOR: Record<string, ReactNode> = {
  tuan: <><path d="M8 6H92V94H80V18H20V94H8Z" fill={ink} /><path d="M24 22L42 32V96L24 92ZM76 22L58 32V96L76 92Z" fill={ink} /></>,
  triet: <><path d="M8 6H92V94H80V18H20V94H8Z" fill={ink} /><path d="M24 22H48V94H24ZM52 22H76V94H52Z" fill={ink} /><path d="M20 52H80V64H20Z" fill={ink} stroke={cut} strokeWidth="4" /></>,
}

export function Sign({ star: s, className }: { star: Star; className?: string }) {
  return <svg viewBox="0 0 100 100" aria-hidden className={className}>{SIGN[s.id] ?? DOOR[s.id] ?? <PhuSign id={s.id} />}</svg>
}

/** Biểu tượng trên miếng màu ngũ hành */
export function Emblem({ star, className }: { star: Star; className?: string }) {
  const [bg, fg] = lookOf(star)
  return <span style={{ '--card': bg, background: bg, color: fg } as React.CSSProperties} className={cn('grid size-12 shrink-0 place-items-center rounded-[5px]', className)}><Sign star={star} className="size-[68%]" /></span>
}
