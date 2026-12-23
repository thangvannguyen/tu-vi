import { useState } from 'react'
import { motion } from 'motion/react'
import { InfoBox } from '../ui/display'
import { SvgButton } from '../ui/controls'

/* Các đời của một linh hồn: cao thấp là mức tiến hóa, có lúc thụt lùi */
const LIVES: { name: string; x: number; y: number; text: string }[] = [
  { name: 'Đời N−2', x: 45, y: 168, text: 'Sống bình thường, gieo cả nhân lành lẫn nhân xấu. Một phần chưa trổ quả, nằm lại trong kho.' },
  { name: 'Đời N−1', x: 130, y: 118, text: 'Biết giúp người, học được nhiều bài học: linh hồn đi lên. Hạt lành trong kho tăng thêm.' },
  { name: 'Đời N', x: 215, y: 142, text: 'Sa ngã, làm nhiều việc xấu nên thụt lùi. Có thể vẫn giàu sang, vì đang hưởng quả lành của đời trước.' },
  { name: 'Đời N+1', x: 300, y: 88, text: 'Vừa sinh ra đã gặp cảnh khó: đang trả quả của đời N, dù “phiên bản” này chưa làm gì sai. Sống tốt thì linh hồn lại đi lên.' },
  { name: 'Các đời sau', x: 385, y: 42, text: 'Lùi ít hay nhiều rồi cũng đi lên tiếp, cho đến khi linh hồn hoàn thiện và “quay về”.' },
]

/** Đường tiến hóa của một linh hồn qua nhiều đời */
export function LinhHon() {
  const [sel, setSel] = useState(3)
  return (
    <div className="space-y-4">
      <svg viewBox="0 0 430 215" role="group" aria-label="Các đời của một linh hồn" className="mx-auto w-full max-w-2xl" textAnchor="middle">
        <path d="M20 200H415" className="stroke-rule" />
        <text x="20" y="22" textAnchor="start" className="fill-muted-foreground text-[11px]">càng cao: càng tiến hóa</text>
        <motion.polyline points={LIVES.map((l) => `${l.x},${l.y}`).join(' ')} className="fill-none stroke-gold stroke-[3]" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.4 }} />
        {LIVES.map((l, i) => (
          <SvgButton key={l.name} label={l.name} pressed={i === sel} onPress={() => setSel(i)}>
            <circle cx={l.x} cy={l.y} r="24" className="fill-transparent" />
            <circle cx={l.x} cy={l.y} r={i === sel ? 13 : 9} className={i === sel ? 'fill-primary stroke-sun stroke-[3]' : 'fill-panel stroke-gold stroke-2'} />
            <text x={l.x} y={l.y + 32} className="fill-foreground text-[12px] font-bold">{l.name}</text>
          </SvgButton>
        ))}
      </svg>
      <InfoBox><p aria-live="polite"><b>{LIVES[sel].name}.</b> {LIVES[sel].text}</p></InfoBox>
    </div>
  )
}
