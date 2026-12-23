import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Icon, type IconName } from '@/components/icons'
import { Segmented } from '../ui/controls'
import { InfoBox, SideBySide } from '../ui/display'

const CAN: { can: string; tran: string; thuc: string; icon: IconName; good: string; bad: string }[] = [
  { can: 'Mắt', tran: 'Sắc (hình ảnh)', thuc: 'Nhãn thức', icon: 'eye', good: 'Thấy hoa đẹp, vui và muốn chăm cho cây', bad: 'Thấy người khác có của, sinh ganh ghét' },
  { can: 'Tai', tran: 'Thanh (âm thanh)', thuc: 'Nhĩ thức', icon: 'quote', good: 'Nghe góp ý, biết ơn và sửa mình', bad: 'Nghe góp ý, tức giận và cãi lại' },
  { can: 'Mũi', tran: 'Hương (mùi)', thuc: 'Tỷ thức', icon: 'seed', good: 'Ngửi mùi cơm mới, thầm cảm ơn người nấu', bad: 'Ngửi mùi khó chịu, buông lời chê bai' },
  { can: 'Lưỡi', tran: 'Vị (vị nếm)', thuc: 'Thiệt thức', icon: 'mouth', good: 'Ăn món ngon, nghĩ đến việc chia phần', bad: 'Ăn món dở, mắng người nấu' },
  { can: 'Thân', tran: 'Xúc (chạm)', thuc: 'Thân thức', icon: 'hand', good: 'Thấy lạnh, nghĩ đến người thiếu áo', bad: 'Thấy nóng, trút bực lên người bên cạnh' },
]
type Seed = 'good' | 'bad'
const TONE: Record<Seed, string> = { good: 'fill-jade', bad: 'fill-bad' }
const MAX = 24
/* Chỗ của hạt thứ i trong kho, xếp từ đáy lên */
const spot = (i: number) => [212 + (i % 8) * 18, 212 - Math.floor(i / 8) * 18] as const

/** 8 thức: giác quan gặp cảnh, ý phân biệt, hạt giống theo băng chuyền vào kho, đủ duyên thì trổ quả */
export function TamThuc() {
  const [can, setCan] = useState(0)
  const [seeds, setSeeds] = useState<Seed[]>([])
  const [text, setText] = useState('Chọn một giác quan, rồi chọn cách tâm bạn phản ứng để gieo một hạt giống.')
  const c = CAN[can], count = (s: Seed) => seeds.filter((x) => x === s).length

  const sow = (s: Seed) => {
    if (seeds.length >= MAX) return
    setSeeds([...seeds, s])
    setText(`${c.thuc} nhận ra ${c.tran.toLowerCase()}, ý thức phân biệt và sinh ra một ý niệm ${s === 'good' ? 'lành' : 'xấu'}. Mạt-na thức chuyển hạt giống ấy vào kho.`)
  }
  const drop = (s: Seed, msg: string) => {
    const at = seeds.indexOf(s)
    if (at < 0) return setText(`Trong kho chưa có hạt giống ${s === 'good' ? 'lành' : 'xấu'} nào.`)
    setSeeds(seeds.filter((_, i) => i !== at))
    setText(msg)
  }
  const btn = 'min-h-11 rounded border border-rule px-3 py-2 text-left text-sm leading-snug transition-colors hover:bg-sun-soft'

  return (
    <SideBySide figure={
      <svg viewBox="0 0 380 270" role="img" aria-label={`Kho tàng thức đang có ${count('good')} hạt lành, ${count('bad')} hạt xấu`} className="w-full">
        <g textAnchor="middle">
          <rect x="10" y="14" width="76" height="52" className="fill-sun-soft stroke-gold" />
          <text x="48" y="36" className="fill-foreground text-[13px] font-bold">{c.tran.split(' ')[0]}</text>
          <text x="48" y="53" className="fill-muted-foreground text-[10.5px]">trần (cảnh)</text>
          <rect x="112" y="14" width="76" height="52" className="fill-sun-soft stroke-gold" />
          <text x="150" y="36" className="fill-foreground text-[13px] font-bold">{c.can}</text>
          <text x="150" y="53" className="fill-muted-foreground text-[10.5px]">căn</text>
          <rect x="214" y="14" width="152" height="52" className="fill-panel" />
          <text x="290" y="36" className="fill-panel-foreground text-[13px] font-bold">{c.thuc} + Ý thức</text>
          <text x="290" y="53" className="fill-panel-muted text-[10.5px]">nhận ra và phân biệt</text>
          <path d="M88 40h20M190 40h20" className="stroke-primary stroke-2" />
        </g>
        {/* băng chuyền */}
        <path d="M290 66V116" className="stroke-primary stroke-[10] opacity-20" />
        <motion.path d="M290 66V116" className="fill-none stroke-primary stroke-2 [stroke-dasharray:5_6]" animate={{ strokeDashoffset: [0, -22] }} transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }} />
        <text x="276" y="88" textAnchor="end" className="fill-foreground text-[12px] font-bold">Thức 7: Mạt-na</text>
        <text x="276" y="103" textAnchor="end" className="fill-muted-foreground text-[10.5px]">băng chuyền chuyển vào, lấy ra</text>
        {/* kho */}
        <path d="M196 122V228H370V122" className="fill-muted stroke-foreground stroke-2" />
        <text x="283" y="248" textAnchor="middle" className="fill-foreground text-[12px] font-bold">Thức 8: A-lại-ya, kho chứa</text>
        <AnimatePresence>
          {seeds.map((s, i) => {
            const [x, y] = spot(i)
            return <motion.ellipse key={i} rx="6" ry="7.5" className={TONE[s]} initial={{ cx: 290, cy: 70, opacity: 0 }} animate={{ cx: x, cy: y, opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7 }} />
          })}
        </AnimatePresence>
        <g className="text-[12px]">
          <ellipse cx="22" cy="146" rx="6" ry="7.5" className={TONE.good} /><text x="36" y="150" className="fill-foreground">Hạt lành: {count('good')}</text>
          <ellipse cx="22" cy="174" rx="6" ry="7.5" className={TONE.bad} /><text x="36" y="178" className="fill-foreground">Hạt xấu: {count('bad')}</text>
          <text x="16" y="206" className="fill-muted-foreground text-[11px]">Bên nào nhiều hơn thì</text>
          <text x="16" y="221" className="fill-muted-foreground text-[11px]">quả bên ấy trổ nhiều hơn.</text>
        </g>
      </svg>
    }>
      <Segmented options={CAN.map((x, i) => [i, x.can] as const)} value={can} onChange={setCan} />
      <div className="grid gap-2">
        <button type="button" onClick={() => sow('good')} className={btn}><b className="text-jade">Gieo hạt lành.</b> {c.good}</button>
        <button type="button" onClick={() => sow('bad')} className={btn}><b className="text-bad">Gieo hạt xấu.</b> {c.bad}</button>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <button type="button" onClick={() => drop('good', 'Đủ duyên: một hạt lành nảy mầm, trổ thành quả tốt.')} className={btn}>Hạt lành đủ duyên</button>
        <button type="button" onClick={() => drop('bad', 'Đủ duyên: một hạt xấu nảy mầm, người gieo phải nhận quả xấu.')} className={btn}>Hạt xấu đủ duyên</button>
      </div>
      <button type="button" onClick={() => drop('bad', 'Hạt xấu gặp nghịch duyên (nhiều hạt lành và duyên lành chen vào) nên hư đi, không trổ quả.')} className={btn}>Hạt xấu gặp nghịch duyên</button>
      <InfoBox className="min-h-24"><p aria-live="polite" className="flex gap-2"><Icon name="bulb" className="mt-0.5 size-4.5 text-primary" /><span>{text}{seeds.length >= MAX && ' Kho của hình đã đầy, còn kho thật thì vô tận.'}</span></p></InfoBox>
    </SideBySide>
  )
}
