/* Hình của “Tử Vi trả lời được gì?” (khung 600 × 320) và “Biết trước để làm gì?” (khung 300 × 220), không có nền: màu phải nổi trên cả trang trắng lẫn trang tối. Chữ và nét nằm ngoài vật thì dùng currentColor */
import type { ReactNode } from 'react'

const P = '#6d1f5e', INK = '#2b0a24', C = '#fff8e6', G = '#ffc928', R = '#d43d23', GREEN = '#2f8f5b', BLUE = '#2460a8', SKY = '#8fbbe6', WOOD = '#8a4a26'
const spark = (x: number, y: number, r: number) => `M${x} ${y - r}Q${x + r * 0.16} ${y - r * 0.16} ${x + r} ${y}Q${x + r * 0.16} ${y + r * 0.16} ${x} ${y + r}Q${x - r * 0.16} ${y + r * 0.16} ${x - r} ${y}Q${x - r * 0.16} ${y - r * 0.16} ${x} ${y - r}Z`
const coin = (x: number, y: number) => <g key={`${x}-${y}`}><circle cx={x} cy={y} r="21" fill={G} stroke={INK} strokeWidth="3" /><path d={`M${x - 6} ${y - 6}h12v12h-12z`} fill={INK} /></g>
const txt = (x: number, y: number, t: string, size = 24, fill = 'currentColor', anchor: 'start' | 'middle' = 'middle') => <text x={x} y={y} fontSize={size} fill={fill} textAnchor={anchor} className="font-heading" fontWeight="800">{t}</text>
const MIND = [[258, 96], [300, 62], [344, 92], [330, 140], [280, 146], [300, 200], [250, 262], [352, 258]]
const JAR = "M196 56H404V84H388C430 104 444 140 444 186V270Q444 300 412 300H188Q156 300 156 270V186C156 140 170 104 212 84H196Z"

export const ASK_ART: Record<'self' | 'money' | 'work' | 'time', ReactNode> = {
  // Trong mỗi người là một bầu sao
  self: <>
    {Array.from({ length: 21 }, (_, i) => <path key={i} d="M300 -2V-30" stroke={G} strokeWidth="9" strokeLinecap="round" transform={`rotate(${i * 12 - 120} 300 170)`} />)}
    <path d="M155 320A152 152 0 1 1 445 320Z" fill={G} />
    <path d="M300 22C356 22 384 62 380 114C378 150 362 172 342 184V206C400 214 452 244 462 320H138C148 244 200 214 258 206V184C238 172 222 150 220 114C216 62 244 22 300 22Z" fill={P} />
    <path d="M258 96L300 62L344 92L330 140L280 146L258 96M280 146L300 200L250 262M300 200L352 258" fill="none" stroke={G} strokeWidth="3" opacity=".8" />
    {MIND.map(([x, y], i) => <path key={x + y} d={spark(x, y, i === 5 ? 26 : 14)} fill={i === 5 ? G : C} />)}
    {[[190, 290], [220, 240], [404, 280], [380, 236], [300, 292], [316, 116], [240, 124]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3.500" fill={C} />)}
  </>,
  // Hũ tiền có vạch mức, không có con số
  money: <>
    <path d={JAR} fill={R} opacity=".16" />
    {[[186, 276], [226, 278], [266, 276], [306, 278], [346, 276], [386, 278], [416, 270], [204, 242], [246, 244], [288, 242], [328, 244], [370, 242], [410, 236], [186, 212], [226, 210], [268, 208], [310, 210], [352, 208], [392, 206]].map(([x, y]) => coin(x, y))}
    {coin(290, 24)}{coin(330, 120)}
    <path d={JAR} fill="none" stroke={R} strokeWidth="9" strokeLinejoin="round" /><path d="M186 66H414" stroke={R} strokeWidth="24" strokeLinecap="round" />
    <path d="M470 112V290M470 112H488M470 200H488M470 290H488" stroke="currentColor" strokeWidth="5" strokeLinecap="round" fill="none" />
    {txt(500, 121, 'Nhiều', 26, undefined, 'start')}{txt(500, 209, 'Vừa', 26, undefined, 'start')}{txt(500, 298, 'Ít', 26, undefined, 'start')}
    <path d="M118 182L146 200L118 218Z" fill={R} /><path d="M66 200H120" stroke={R} strokeWidth="8" strokeLinecap="round" />
  </>,
  // Biển chỉ hướng ở ngã đường
  work: <>
    <path d="M0 320V262Q150 214 300 236T600 224V320Z" fill={GREEN} /><path d="M250 320L292 238H316L372 320Z" fill="#fbe3a6" />
    <path d="M296 20H312V256H296Z" fill={WOOD} /><circle cx="304" cy="18" r="12" fill={R} />
    <path d="M250 40H452L486 70L452 100H250Z" fill={G} /><path d="M360 116H158L124 146L158 176H360Z" fill={BLUE} /><path d="M262 192H420L450 218L420 244H262Z" fill={R} />
    {txt(362, 80, 'Hợp nhất', 30, INK)}{txt(250, 156, 'Hợp vừa', 30, C)}{txt(344, 227, 'Ít hợp', 26, C)}
    <g transform="translate(180 248)"><path d="M-17 34V-4Q-16 -28 0 -28T17 -4V34H5V8H-5V34Z" fill={P} /><path d="M12 -20L44 -48" stroke={P} strokeWidth="9" strokeLinecap="round" /><circle cy="-46" r="14" fill="#e9b48b" /><path d="M-15 -46A15 15 0 0 1 15 -48Q0 -54 -15 -46Z" fill={WOOD} /></g>
  </>,
  // Sóng lên, sóng xuống; người chèo là mình
  time: <>
    <circle cx="150" cy="82" r="38" fill={G} />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M150 30V14" stroke={G} strokeWidth="6" strokeLinecap="round" transform={`rotate(${i * 30} 150 82)`} />)}
    <path d="M424 98a26 26 0 0 1 4 -52a38 38 0 0 1 72 -6a30 30 0 0 1 14 58Z" fill={SKY} /><path d="M440 114l-10 24M470 114l-10 24M500 114l-10 24" stroke={BLUE} strokeWidth="6" strokeLinecap="round" />
    <path d="M0 236C70 236 90 150 180 150S310 268 400 268S520 190 600 190V320H0Z" fill={SKY} />
    <g className="origin-boat"><path d="M154 142C154 118 162 110 174 110S192 120 192 142Z" fill={P} /><circle cx="172" cy="96" r="13" fill="#e9b48b" /><path d="M150 92L172 74L194 92Z" fill={WOOD} /><path d="M118 142H242Q230 174 206 174H156Q130 174 118 142Z" fill={R} /><path d="M184 118L236 186" stroke={WOOD} strokeWidth="7" strokeLinecap="round" /><path d="M228 176L252 196L240 204L222 184Z" fill={WOOD} /></g>
    <path d="M0 262C70 262 90 176 180 176S310 294 400 294S520 216 600 216V320H0Z" fill={BLUE} />
    {txt(180, 250, 'Thuận', 30, C)}<path d="M400 196V252M384 238L400 256L416 238" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />{txt(400, 182, 'Khó', 30)}
  </>,
}

export const GOAL_ART: Record<string, ReactNode> = {
  // Soi kính lúp vào lá số
  'Tri mệnh': <>
    <path d="M40 24H216V200H40Z" fill={G} /><path d="M84 24V200M172 24V200M40 68H216M40 156H216M128 24V68M128 156V200M40 112H84M172 112H216" stroke={R} strokeWidth="5" fill="none" /><path d="M40 24H216V200H40Z" stroke={R} strokeWidth="8" strokeLinejoin="round" fill="none" />
    <path d="M222 164L268 208" stroke={WOOD} strokeWidth="20" strokeLinecap="round" /><circle cx="176" cy="118" r="62" fill={C} stroke={P} strokeWidth="13" /><path d={spark(176, 118, 44)} fill={R} /><path d="M136 96Q146 78 164 72" stroke={SKY} strokeWidth="7" strokeLinecap="round" fill="none" />
  </>,
  // Diều gặp gió
  'Thuận mệnh': <>
    <path d="M10 66H92Q116 66 116 46T96 28T80 42M10 104H128M26 142H84Q104 142 104 160T86 176T74 166" stroke={SKY} strokeWidth="9" strokeLinecap="round" fill="none" />
    <path d="M196 124Q170 170 200 184T186 216" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none" /><path d="M188 158l-20 -8v18zM188 158l20 -8v18zM203 186l-19 -7v17zM203 186l19 -7v17z" fill={BLUE} />
    <path d="M268 8L252 100L196 124L172 52Z" fill={R} /><path d="M268 8L252 100L213 72Z" fill={G} /><path d="M196 124L213 72L172 52Z" fill={G} /><path d="M268 8L196 124M172 52L252 100" stroke={P} strokeWidth="5" strokeLinecap="round" />
  </>,
  // Hai tay cầm bánh lái
  'Chế mệnh': <>
    {Array.from({ length: 8 }, (_, i) => <path key={i} d="M150 110V14" stroke={WOOD} strokeWidth="13" strokeLinecap="round" transform={`rotate(${i * 45 + 22.5} 150 110)`} />)}
    <circle cx="150" cy="110" r="62" fill="none" stroke={R} strokeWidth="19" /><circle cx="150" cy="110" r="24" fill={G} /><path d={spark(150, 110, 17)} fill={R} />
    <path d="M6 220V182Q30 134 74 116L90 142Q66 160 58 220Z" fill={BLUE} /><path d="M294 220V182Q270 134 226 116L210 142Q234 160 242 220Z" fill={BLUE} />
    <path d="M70 118Q68 90 88 88Q108 90 104 112Q102 138 88 142Z" fill="#e9b48b" /><path d="M230 118Q232 90 212 88Q192 90 196 112Q198 138 212 142Z" fill="#e9b48b" />
  </>,
}
