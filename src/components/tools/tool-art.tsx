/* Hình minh họa 16 công cụ, khung 160 × 110, đặt thẳng trên nền trang (không khung nền).
   D và BG lấy từ biến --t-* của .term-art nên đổi theo sáng tối; các màu còn lại nổi trên cả hai nền */
import type { ReactNode } from 'react'

const P = '#7a2a6b', INK = '#2b0a24', C = '#fff3d0', G = '#ffbe1a', R = '#d43d23', V = '#2f8f5b', B = '#2f6fbd', SKY = '#8fbbe6', SKIN = '#ffdcae', WOOD = '#8a4a26', D = 'var(--t-d)', BG = 'var(--t-bg)'
const spark = (x: number, y: number, r: number) => `M${x} ${y - r}Q${x + r * 0.16} ${y - r * 0.16} ${x + r} ${y}Q${x + r * 0.16} ${y + r * 0.16} ${x} ${y + r}Q${x - r * 0.16} ${y + r * 0.16} ${x - r} ${y}Q${x - r * 0.16} ${y - r * 0.16} ${x} ${y - r}Z`
const Txt = ({ x, y, size, fill = INK, children }: { x: number; y: number; size: number; fill?: string; children: ReactNode }) => <text x={x} y={y} fontSize={size} fill={fill} textAnchor="middle" fontWeight="800" className="font-heading">{children}</text>
const line = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' } as const
const House = ({ x, y, s = 1, roof = P, wall = C }: { x: number; y: number; s?: number; roof?: string; wall?: string }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-14 0H14V18H-14Z" fill={wall} /><path d="M0 -15L20 2H-20Z" fill={roof} /><path d="M-4 6H4V18H-4Z" fill={roof} /></g>
const RING = [[0, 0], [1, 0], [2, 0], [3, 0], [3, 1], [3, 2], [3, 3], [2, 3], [1, 3], [0, 3], [0, 2], [0, 1]]

const TOOL_ART: Record<string, ReactNode> = {
  // Tờ lịch năm sinh, đóng dấu tên năm
  'can-chi': <>
    <path d="M22 22H112V100Q112 104 108 104H26Q22 104 22 100Z" fill={C} /><path d="M22 42V20Q22 14 28 14H106Q112 14 112 20V42Z" fill={R} /><path d="M44 6V22M90 6V22" stroke={INK} strokeWidth="6" {...line} /><Txt x={67} y={80} size={34}>1990</Txt><path d="M40 91H94" stroke="#e3cfa0" strokeWidth="4" {...line} />
    <circle cx="124" cy="76" r="26" fill={G} /><circle cx="124" cy="76" r="20" fill="none" stroke={INK} strokeWidth="2" /><Txt x={124} y={83} size={19}>Ngọ</Txt></>,
  // Kim đồng hồ quay lùi một tiếng
  'doi-gio': <>
    <circle cx="66" cy="57" r="46" fill={B} /><circle cx="66" cy="57" r="36" fill={C} /><path d="M66 57L42 43A28 28 0 0 1 66 29Z" fill={G} /><path d="M66 27V57L84 66" stroke={INK} strokeWidth="6" {...line} /><path d="M66 57L43 44" stroke={R} strokeWidth="6" {...line} /><circle cx="66" cy="57" r="5" fill={INK} />
    <path d="M112 34H150Q154 34 154 38V62Q154 66 150 66H126L114 76V66H112Q108 66 108 62V38Q108 34 112 34Z" fill={R} /><Txt x={131} y={58} size={20} fill="#fff">-1h</Txt></>,
  // Nửa ngày nửa đêm
  'canh-gio': <>
    <path d="M80 8A47 47 0 0 0 80 102Z" fill={G} /><path d="M80 8A47 47 0 0 1 80 102Z" fill="#3b2a78" /><circle cx="80" cy="55" r="19" fill={C} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d="M80 13V21" stroke={i > 0 && i < 6 ? C : INK} strokeWidth="3.500" strokeLinecap="round" transform={`rotate(${i * 30} 80 55)`} />)}
    <circle cx="51" cy="55" r="8" fill={R} /><path d="M112 45A10.500 10.500 0 1 0 118 61A8.500 8.500 0 0 1 112 45Z" fill={C} /><path d={spark(97, 27, 5)} fill={C} /><path d="M80 55V43M80 55L88 60" stroke={INK} strokeWidth="4" {...line} /></>,
  // Em bé ngủ trong trăng
  'pham-gio': <>
    <path d="M70 6A48 48 0 1 0 122 74A42 42 0 0 1 70 6Z" fill={G} /><circle cx="93" cy="55" r="25" fill={SKIN} /><path d="M84 32Q93 44 102 32Q93 25 84 32Z" fill={INK} /><path d="M80 55q4 4 8 0M98 55q4 4 8 0M89 65q4 3.500 8 0" stroke={INK} strokeWidth="2.600" {...line} /><circle cx="77" cy="63" r="4.500" fill="#f08a6a" /><circle cx="109" cy="63" r="4.500" fill="#f08a6a" /><path d="M58 104C60 86 74 79 93 79S126 86 128 104Z" fill={B} />
    <path d="M120 34H131L120 47H131M136 12H150L136 28H150" stroke={R} strokeWidth="4" {...line} /></>,
  // Lá số đang nhận sao
  'an-sao': <>
    {RING.map(([c, r], i) => <rect key={i} x={34 + c * 23.500} y={9 + r * 23.500} width="21.500" height="21.500" rx="2" fill={[1, 6, 10].includes(i) ? G : i % 4 === 0 ? P : D} />)}<path d={spark(80.500, 55, 21)} fill={R} />
    <path d={spark(68.500, 20, 8)} fill={INK} /><path d={spark(115, 90, 8)} fill={INK} /><path d={spark(45, 66.500, 8)} fill={INK} /><path d={spark(148, 22, 10)} fill={G} /><path d={spark(14, 34, 8)} fill={G} /><path d={spark(144, 78, 6)} fill={B} /></>,
  // Lửa gặp nước
  'ngu-hanh': <>
    <circle cx="48" cy="55" r="42" fill={R} /><path d="M50 20C56 36 72 42 70 62C69 76 59 84 48 84S27 76 27 62C27 52 33 48 36 40C40 44 41 47 41 50C48 44 51 34 50 20Z" fill={G} /><path d="M49 56C53 64 58 66 56 74Q53 80 48 80T40 73C40 66 47 64 49 56Z" fill={C} />
    <circle cx="112" cy="55" r="42" fill={B} /><path d="M112 20C122 38 133 48 133 62A21 21 0 0 1 91 62C91 48 102 38 112 20Z" fill={C} /><path d="M100 64A12 12 0 0 0 111 75" stroke={B} strokeWidth="4" {...line} /></>,
  // Ghim vị trí trên lá số
  '12-cung': <>
    <g transform="translate(80 66) scale(1 .56) rotate(45)">{RING.map(([c, r], i) => <rect key={i} x={-54 + c * 27.500} y={-54 + r * 27.500} width="25" height="25" rx="2" fill={i === 0 ? G : i % 3 === 0 ? SKY : D} />)}</g>
    <path d="M80 34C62 18 62 -2 80 -2S98 18 80 34Z" transform="translate(0 3)" fill={R} /><circle cx="80" cy="14" r="6.500" fill={C} /></>,
  // Một nhà nối với ba nhà
  'tam-phuong': <>
    <path d="M80 60L28 30M80 60L132 30M80 60V20" stroke={G} strokeWidth="5" strokeDasharray="1 9" {...line} /><House x={28} y={24} s={0.95} roof={B} /><House x={132} y={24} s={0.95} roof={V} /><House x={80} y={17} s={0.8} roof={P} /><path d="M20 104H140" stroke={D} strokeWidth="6" {...line} /><House x={80} y={72} s={1.65} roof={R} wall={G} /></>,
  // Sao sáng, vừa, tối trên thanh chỉnh
  'do-sang': <>
    {Array.from({ length: 12 }, (_, i) => <path key={i} d="M126 6V-1" stroke={G} strokeWidth="4" strokeLinecap="round" transform={`rotate(${i * 30} 124 42) translate(-2 5)`} />)}<path d={spark(124, 42, 28)} fill={G} /><path d={spark(72, 46, 22)} fill="#e8a24c" /><path d={spark(28, 50, 17)} fill={D} />
    <path d="M16 94H150" stroke={D} strokeWidth="9" {...line} /><path d="M16 94H112" stroke={G} strokeWidth="9" {...line} /><circle cx="114" cy="94" r="11" fill={P} /></>,
  // Ngôi sao bước ra từ trang sách
  'sao-o-cung': <>
    <path d="M80 52Q50 36 14 46V98Q50 88 80 104Q110 88 146 98V46Q110 36 80 52Z" fill={P} /><path d="M80 48Q52 32 20 40V90Q52 82 80 97Q108 82 140 90V40Q108 32 80 48Z" fill={C} /><path d="M80 50V96" stroke={P} strokeWidth="3" /><path d="M30 54Q50 51 68 59M30 67Q50 64 68 72M92 72Q110 64 130 67" stroke="#d8b98c" strokeWidth="4" {...line} />
    <path d={spark(106, 33, 31)} fill={G} /><path d={spark(62, 17, 9)} fill={R} /></>,
  // Đồng hồ điểm
  'cham-diem': <>
    {[[R, 180, 225], [G, 229, 311], [V, 315, 360]].map(([c, a, b]) => { const p = (d: number) => `${(80 + 54 * Math.cos((d * Math.PI) / 180)).toFixed(1)} ${(74 + 54 * Math.sin((d * Math.PI) / 180)).toFixed(1)}`; return <path key={c} d={`M${p(+a)}A54 54 0 0 1 ${p(+b)}`} stroke={String(c)} strokeWidth="21" fill="none" /> })}
    <path d="M74 70L113 41L85 81Z" fill={P} /><circle cx="80" cy="75" r="10" fill={P} /><Txt x={80} y={107} size={21} fill="currentColor">8,5</Txt></>,
  // Cân hai bên
  'cuc-menh': <>
    <path d="M80 14V96M54 100H106" stroke={P} strokeWidth="8" {...line} /><path d="M26 34L134 24" stroke={P} strokeWidth="7" {...line} /><circle cx="80" cy="14" r="9" fill={G} /><path d="M26 34L10 70M26 34L42 70M134 24L118 60M134 24L150 60" stroke={P} strokeWidth="2.500" {...line} />
    <circle cx="26" cy="56" r="14" fill={V} /><path d="M26 64V54M26 58Q18 58 18 50Q26 50 26 58ZM26 56Q34 56 34 47Q26 47 26 56Z" fill={C} stroke={C} strokeWidth="1.500" /><circle cx="134" cy="46" r="14" fill={B} /><path d="M134 37C138 43 141 46 141 50A7 7 0 0 1 127 50C127 46 130 43 134 37Z" fill={C} /><path d="M4 70H48Q44 86 26 86T4 70ZM112 60H156Q152 76 134 76T112 60Z" fill={G} /></>,
  // Các chặng 10 năm cao thấp
  'dai-van': <>
    {[[14, 44, R], [40, 66, G], [66, 34, R], [92, 82, V], [118, 60, G]].map(([x, h, c]) => <rect key={x} x={+x} y={102 - +h} width="21" height={+h} rx="3" fill={String(c)} />)}<path d="M8 104H146" stroke={P} strokeWidth="5" {...line} />
    <path d="M24 46L50 24L76 54L102 9L129 30" stroke={P} strokeWidth="4" {...line} />{[[24, 46], [50, 24], [76, 54], [102, 9], [129, 30]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="6" fill={C} stroke={P} strokeWidth="3.500" />)}</>,
  // Lịch 12 tháng, khoanh một tháng
  'tieu-han': <>
    <rect x="22" y="14" width="116" height="90" rx="5" fill={C} /><path d="M22 34V19Q22 14 27 14H133Q138 14 138 19V34Z" fill={V} /><path d="M48 6V21M112 6V21" stroke={INK} strokeWidth="6" {...line} />{Array.from({ length: 12 }, (_, i) => <g key={i}><rect x={31 + (i % 4) * 25.500} y={41 + Math.floor(i / 4) * 20.500} width="21" height="16" rx="2" fill={i === 6 ? R : '#f0d9a4'} /><Txt x={41.500 + (i % 4) * 25.500} y={53 + Math.floor(i / 4) * 20.500} size={11} fill={i === 6 ? '#fff' : INK}>{i + 1}</Txt></g>)}
    <ellipse cx="92.500" cy="69.500" rx="19" ry="15" stroke={P} strokeWidth="4" {...line} /></>,
  // Leo từng bậc, mỗi bậc một năm
  'luu-nien-dai-han': <>
    <path d="M10 104V84H38V68H66V52H94V36H122V20H150V104Z" fill={B} /><path d="M10 84H38V68H66V52H94V36H122V20H150" stroke={SKY} strokeWidth="6" fill="none" strokeLinejoin="round" />{[1, 2, 3, 4, 5].map((n, i) => <Txt key={n} x={24 + i * 28} y={100 - i * 16} size={13} fill="#fff">{n}</Txt>)}
    <g transform="translate(80 49)"><circle cy="-33" r="8" fill={SKIN} /><path d="M-9 -34Q0 -47 9 -34Z" fill={WOOD} /><path d="M-7 -24H7L6 -8H-6Z" fill={R} /><path d="M-3 -8L-6 0M4 -9L11 -10L12 -16M6 -21L15 -27" stroke={INK} strokeWidth="4.500" {...line} /></g><path d={spark(136, 7, 9)} fill={G} /></>,
  // Sao xấu bay ngang trời, đếm từng cặp
  'sao-luu': <>
    {[[112, 24, 1], [76, 50, 0.85], [130, 66, 0.7]].map(([x, y, k]) => <g key={x} transform={`translate(${x} ${y}) scale(${k})`}><path d="M-10 6L-74 34L-4 14Z" fill={G} /><path d="M-8 -4L-60 12L-6 6Z" fill="#f29a3a" /><circle r="17" fill={R} /><path d="M-8 -4L-3 -1M8 -4L3 -1M-6 8Q0 3 6 8" stroke="#fff" strokeWidth="2.800" {...line} /></g>)}
    <path d="M22 82V102M32 82V102M42 82V102M52 82V102M16 97L58 87" stroke={P} strokeWidth="4.500" {...line} /></>,
}

export function ToolArt({ id, className }: { id: string; className?: string }) {
  return <svg viewBox="0 0 160 110" aria-hidden className={`term-art ${className ?? ''}`} style={{ '--card': BG } as React.CSSProperties}>{TOOL_ART[id]}</svg>
}
