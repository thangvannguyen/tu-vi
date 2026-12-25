/* Hình giải nghĩa cho từng thuật ngữ, khung 100 × 100, đặt thẳng trên nền trang. Vàng là thứ đang nói tới, C là phần đi kèm, D là phần còn lại.
   Đỏ chỉ dùng cho khắc, xấu; màu ngũ hành chỉ dùng khi hình nói về ngũ hành.
   Màu lấy từ biến --t-* (index.css): trang trắng, trang tối và khối đêm đầu trang mỗi nơi một bộ. BG là màu nền để khoét, K là mực trên mảng vàng, GT là vàng đậm cho chữ và nét */
import type { ReactNode } from 'react'
import { Sign } from '@/components/stars/Sign'
import { STARS } from '@/data/stars'
import { shortName } from '@/components/stars/star-kin'
import { cn } from '@/lib/utils'
import { CHI_POS, NHI_HOP_PAIRS, tamHop } from '@/domain/dia-chi'

const G = 'var(--t-g)', GT = 'var(--t-gt)', C = 'var(--t-c)', R = 'var(--t-r)', D = 'var(--t-d)', BG = 'var(--t-bg)', K = '#3a1132', YIN = 'var(--t-yin)', V = '#35a86c', B = '#4a8fe0'
const range = (n: number) => Array.from({ length: n }, (_, i) => i)
const polar = (r: number, deg: number, x = 50, y = 50): [number, number] => { const a = ((deg - 90) * Math.PI) / 180; return [+(x + r * Math.cos(a)).toFixed(1), +(y + r * Math.sin(a)).toFixed(1)] }

/** Ngôi sao bốn cánh */
const Spark = ({ x, y, r, fill = G }: { x: number; y: number; r: number; fill?: string }) => <path fill={fill} d={`M${x} ${y - r}Q${x + r * 0.16} ${y - r * 0.16} ${x + r} ${y}Q${x + r * 0.16} ${y + r * 0.16} ${x} ${y + r}Q${x - r * 0.16} ${y + r * 0.16} ${x - r} ${y}Q${x - r * 0.16} ${y - r * 0.16} ${x} ${y - r}Z`} />
const Txt = ({ x = 50, y, size, fill = C, children }: { x?: number; y: number; size: number; fill?: string; children: ReactNode }) => <text x={x} y={y} fontSize={size} fill={fill} textAnchor="middle" fontWeight="800" className="font-heading">{children}</text>
/** Mũi tên thẳng */
function Arrow({ from: [x1, y1], to: [x2, y2], color = C, w = 3.5 }: { from: [number, number]; to: [number, number]; color?: string; w?: number }) {
  const l = Math.hypot(x2 - x1, y2 - y1), u = (x2 - x1) / l, v = (y2 - y1) / l, h = w * 2.4, bx = x2 - u * h, by = y2 - v * h
  return <><path d={`M${x1} ${y1}L${bx} ${by}`} stroke={color} strokeWidth={w} strokeLinecap="round" /><path d={`M${x2} ${y2}L${bx - v * h * 0.62} ${by + u * h * 0.62}L${bx + v * h * 0.62} ${by - u * h * 0.62}Z`} fill={color} /></>
}
const Star = ({ name, x, y, s, color = GT }: { name: string; x: number; y: number; s: number; color?: string }) => {
  const star = STARS.find((k) => shortName(k) === name)
  return star ? <g transform={`translate(${x - s / 2} ${y - s / 2}) scale(${s / 100})`} color={color}><Sign star={star} /></g> : null
}
const Person = ({ x, y, s = 1, fill = G }: { x: number; y: number; s?: number; fill?: string }) => <path transform={`translate(${x} ${y}) scale(${s})`} fill={fill} d="M0 -20a9 9 0 1 1 0 18a9 9 0 0 1 0 -18ZM-16 20C-16 6 -9 1 0 1S16 6 16 20Z" />

/* Lá số thu nhỏ */
const mid = (chi: number): [number, number] => [14 + 24 * CHI_POS[chi][0], 14 + 24 * CHI_POS[chi][1]]
function Board({ gold = [], cream = [], base = D, children }: { gold?: number[]; cream?: number[]; base?: string; children?: ReactNode }) {
  return <>{CHI_POS.map(([c, r], i) => <rect key={i} x={3 + 24 * c} y={3 + 24 * r} width="22" height="22" rx="2" fill={gold.includes(i) ? G : cream.includes(i) ? C : base} />)}{children}</>
}
const Line = ({ chi, color = GT, close }: { chi: number[]; color?: string; close?: boolean }) => <path d={`M${chi.map((c) => mid(c).join(' ')).join('L')}${close ? 'Z' : ''}`} fill="none" stroke={color} strokeWidth="3" strokeLinejoin="round" />
const Dots = ({ chi, fill = BG }: { chi: number[]; fill?: string }) => <>{chi.map((c) => <circle key={c} cx={mid(c)[0]} cy={mid(c)[1]} r="4.500" fill={fill} stroke={K} strokeWidth="1.500" />)}</>

/* Năm hành theo vòng tương sinh */
const HANH_GLOW = ['#a49bb0', B, V, '#ee5a3c', '#f5b41f']
const Hanh = ({ r = 11 }: { r?: number }) => <>{HANH_GLOW.map((c, i) => { const [x, y] = polar(37, i * 72, 50, 53); return <circle key={c} cx={x} cy={y} r={r} fill={c} /> })}</>
const hanhArrow = (a: number, b: number, color: string) => {
  const p = polar(37, a * 72, 50, 53), q = polar(37, b * 72, 50, 53), l = Math.hypot(q[0] - p[0], q[1] - p[1]), k = 13.5 / l
  return <Arrow key={a} from={[p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k]} to={[q[0] - (q[0] - p[0]) * k, q[1] - (q[1] - p[1]) * k]} color={color} w={2.8} />
}

/** “Ta” và hành khác. into: mũi tên hướng về ta; khac: khắc */
function Meet({ into, khac }: { into?: boolean; khac?: boolean }) {
  const c = khac ? R : GT
  return (
    <>
      <circle cx="25" cy="50" r="21" fill={C} /><Txt x={25} y={58} size={22} fill={BG}>Ta</Txt>
      <circle cx="83" cy="50" r="13" fill={khac && into ? R : D} stroke={c} strokeWidth="3" />
      {into ? <Arrow from={[66, 50]} to={[48, 50]} color={c} w={4.5} /> : <Arrow from={[49, 50]} to={[67, 50]} color={c} w={4.5} />}
      {khac ? <path d="M51 24L63 36M63 24L51 36" stroke={R} strokeWidth="4" strokeLinecap="round" /> : <path d="M57 22V36M50 29H64" stroke={GT} strokeWidth="4" strokeLinecap="round" />}
    </>
  )
}

/* Bầu trời ba tầng sao: tầng đang nói tới sáng lên */
const SKY: [number, number, number][][] = [
  [[50, 48, 21], [22, 24, 15], [79, 77, 15]],
  [[79, 22, 9], [20, 72, 9], [48, 84, 9], [88, 48, 9], [52, 13, 9]],
  [[36, 10, 4], [66, 34, 4], [9, 46, 4], [32, 60, 4], [68, 61, 4], [36, 92, 4], [64, 95, 4], [94, 30, 4], [8, 90, 4], [92, 95, 4], [66, 8, 4], [6, 8, 4], [34, 36, 4], [94, 8, 4]],
]
const Sky = ({ tier }: { tier: number }) => <>{SKY.flatMap((l, t) => l.map(([x, y, r]) => <Spark key={`${x}-${y}`} x={x} y={y} r={t === tier && t === 2 ? 7 : r} fill={t === tier ? G : D} />))}</>

/** Độ sáng 5 bậc: 5 là Miếu */
function Shine({ n }: { n: number }) {
  const c = [R, C, G, G, G][n - 1], len = [0, 0, 0, 5, 12][n - 1]
  return (
    <>
      {len > 0 && range(12).map((i) => { const [a, b] = polar(29, i * 30 + 15, 50, 42), [x, y] = polar(29 + len, i * 30 + 15, 50, 42); return <path key={i} d={`M${a} ${b}L${x} ${y}`} stroke={G} strokeWidth="3" strokeLinecap="round" /> })}
      {n > 1 ? <Spark x={50} y={42} r={n === 2 ? 22 : 27} fill={c} /> : <><Spark x={50} y={42} r={25} fill={D} /><path d="M30 22L70 62" stroke={R} strokeWidth="4" strokeLinecap="round" /></>}
      {range(5).map((i) => <circle key={i} cx={26 + i * 12} cy="93" r="3.800" fill={i < n ? c : D} />)}
    </>
  )
}

const Six = ({ names, color }: { names: string[]; color: string }) => <>{names.map((n, i) => <Star key={n} name={n} x={20 + (i % 3) * 30} y={i < 3 ? 30 : 70} s={25} color={color} />)}</>
const Pie = ({ pct }: { pct: number }) => <><circle cx="50" cy="50" r="38" fill="none" stroke={D} strokeWidth="13" /><circle cx="50" cy="50" r="38" fill="none" stroke={G} strokeWidth="13" pathLength="100" strokeDasharray={`${pct} 100`} transform="rotate(-90 50 50)" /><Txt y={59} size={25}>{pct}%</Txt></>
const Count = ({ n, label }: { n: ReactNode; label: string }) => <><Txt y={56} size={29} fill={GT}>{n}</Txt><Txt y={68} size={11}>{label}</Txt></>
const Life = ({ late }: { late?: boolean }) => <><path d="M10 74A40 40 0 0 1 50 34" fill="none" stroke={late ? D : G} strokeWidth="8" strokeLinecap="round" /><path d="M50 34A40 40 0 0 1 90 74" fill="none" stroke={late ? G : D} strokeWidth="8" strokeLinecap="round" /><path d="M4 86H96" stroke={C} strokeWidth="3" strokeLinecap="round" /><path d="M50 22V46" stroke={C} strokeWidth="3" strokeLinecap="round" /><circle cx={late ? 78 : 22} cy="46" r="11" fill={G} stroke={BG} strokeWidth="4" /></>
const ringDots = (n: number, r: number, x: number, y: number, dot: number, fill: string) => range(n).map((i) => { const [a, b] = polar(r, (i * 360) / n, x, y); return <circle key={`${x}${i}`} cx={a} cy={b} r={dot} fill={fill} /> })
const Heart = ({ x, y, s, fill = G }: { x: number; y: number; s: number; fill?: string }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 9C-14 0 -10 -10 -4.500 -9.500C-1.500 -9.500 0 -6.500 0 -5.500C0 -6.500 1.500 -9.500 4.500 -9.500C10 -10 14 0 0 9Z" fill={fill} />
const SCATTER = [[8, 8], [17, 18], [32, 9], [40, 19], [57, 8], [65, 18], [81, 9], [90, 19], [82, 34], [91, 43], [80, 58], [91, 66], [82, 82], [92, 92], [57, 82], [65, 92], [33, 92], [41, 82], [9, 82], [18, 92], [9, 57], [18, 67], [8, 33], [18, 43]]

const ART: Record<string, ReactNode> = {
  'Lá số': <Board><rect x="27" y="27" width="46" height="46" rx="2" fill={G} /><path d="M35 40H65M35 50H65M35 60H54" stroke={K} strokeWidth="4" strokeLinecap="round" />{range(12).map((i) => <Spark key={i} x={mid(i)[0]} y={mid(i)[1]} r={i % 3 ? 4 : 7} fill={C} />)}</Board>,
  'Cung': <Board><rect x="30" y="30" width="68" height="68" rx="6" fill={G} stroke={BG} strokeWidth="5" /><Spark x={58} y={58} r={18} fill={K} /><Spark x={82} y={81} r={8} fill={K} /></Board>,
  'Cung Mệnh': <Board gold={[2]}><path d="M26 74L36 64" stroke={GT} strokeWidth="4" strokeLinecap="round" /><Person x={52} y={48} s={1.05} /></Board>,
  'Cung Thân': <Board gold={[6]} cream={[2, 4, 8, 10, 0]}><Person x={50} y={50} s={0.95} fill={C} /></Board>,
  'An sao': <Board>{([[2, 9], [5, 7], [7, 9], [10, 7]] as const).map(([c, r]) => <g key={c}><Arrow from={[50 + (mid(c)[0] - 50) * 0.24, 50 + (mid(c)[1] - 50) * 0.24]} to={[50 + (mid(c)[0] - 50) * 0.66, 50 + (mid(c)[1] - 50) * 0.66]} w={2.4} /><Spark x={mid(c)[0]} y={mid(c)[1]} r={r} /></g>)}<Spark x={50} y={50} r={8} fill={C} /></Board>,
  'Đương số': <><circle cx="50" cy="50" r="42" fill="none" stroke={D} strokeWidth="5" /><Person x={50} y={51} s={1.35} />{ringDots(12, 42, 50, 50, 4.5, C)}</>,

  'Âm dương': <><circle cx="50" cy="50" r="42" fill={G} /><path d="M50 8A42 42 0 0 1 50 92A21 21 0 0 1 50 50A21 21 0 0 0 50 8Z" fill={YIN} /><circle cx="50" cy="29" r="6.500" fill={YIN} /><circle cx="50" cy="71" r="6.500" fill={G} /></>,
  'Ngũ hành': <><circle cx="50" cy="53" r="37" fill="none" stroke={D} strokeWidth="3" /><Hanh r={14} /></>,
  'Tương sinh': <><Hanh />{range(5).map((i) => hanhArrow(i, (i + 1) % 5, C))}</>,
  'Tương khắc': <>{range(5).map((i) => hanhArrow(i, (i + 2) % 5, C))}<Hanh /></>,
  'Sinh nhập': <Meet into />, 'Sinh xuất': <Meet />, 'Khắc nhập': <Meet into khac />, 'Khắc xuất': <Meet khac />,
  'Tương hòa': <><circle cx="35" cy="50" r="26" fill={C} /><circle cx="67" cy="50" r="26" fill={G} fillOpacity=".85" /><Txt x={30} y={58} size={22} fill={BG}>Ta</Txt></>,
  'Âm Dương thuận lý': <>{[26, 74].map((y, i) => <g key={y} fill={i ? YIN : G} stroke="none"><circle cx="22" cy={y} r="15" /><rect x="62" y={y - 15} width="30" height="30" rx="3" /><path d={`M42 ${y - 4}H55M42 ${y + 4}H55`} stroke={C} strokeWidth="3.500" strokeLinecap="round" /></g>)}</>,

  'Thiên can': <>{ringDots(10, 39, 50, 50, 7, G)}<Txt y={62} size={36}>10</Txt></>,
  'Địa chi': <>{ringDots(12, 39, 50, 50, 7, G)}<Txt y={62} size={36}>12</Txt></>,
  'Can Chi': <><circle cx="29" cy="37" r="20" fill="none" stroke={G} strokeWidth="6" />{ringDots(10, 24.500, 29, 37, 3.6, G)}<circle cx="66" cy="62" r="24" fill="none" stroke={C} strokeWidth="6" />{ringDots(12, 28.500, 66, 62, 3.6, C)}<Txt x={29} y={43} size={17} fill={GT}>10</Txt><Txt x={66} y={69} size={19}>12</Txt></>,
  'Nạp âm': <><circle cx="50" cy="40" r="24" fill="#a49bb0" /><path d="M42 32H58V48H42Z" fill={BG} />{[58, 74, 90].map((y, i) => <path key={y} d={`M${5 + i * 3} ${y}q10.500 -10 21 0t21 0t21 0t21 0`} stroke={B} strokeWidth="6" fill="none" strokeLinecap="round" />)}</>,
  'Cục': <Board><rect x="27" y="27" width="46" height="46" rx="2" fill={G} />{[[38, 38], [62, 38], [50, 50], [38, 62], [62, 62]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="5.500" fill={K} />)}</Board>,
  'Canh giờ': <><circle cx="50" cy="50" r="42" fill={D} /><path d={`M50 50L${polar(42, -15).join(' ')}A42 42 0 0 1 ${polar(42, 15).join(' ')}Z`} fill={G} />{range(12).map((i) => <path key={i} d={`M${polar(34, i * 30 + 15).join(' ')}L${polar(42, i * 30 + 15).join(' ')}`} stroke={C} strokeWidth="3" />)}<path d="M50 50V20M50 50L68 60" stroke={C} strokeWidth="5" strokeLinecap="round" /><circle cx="50" cy="50" r="5" fill={C} /></>,
  'Tuổi âm': <><path d="M52 8A42 42 0 1 0 92 62A34 34 0 1 1 52 8Z" fill={C} /><Txt x={62} y={57} size={36} fill={GT}>+1</Txt></>,

  'Chính tinh': <Sky tier={0} />, 'Trung tinh': <Sky tier={1} />, 'Phụ tinh': <Sky tier={2} />,
  'Tứ Hóa': <>{(['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Hóa Kỵ'] as const).map((n, i) => <Star key={n} name={n} x={i % 2 ? 73 : 27} y={i < 2 ? 27 : 73} s={36} color={i === 3 ? R : GT} />)}<Spark x={50} y={50} r={8} fill={C} /></>,
  'Lục cát': <Six color={GT} names={['Văn Xương', 'Văn Khúc', 'Thiên Khôi', 'Thiên Việt', 'Tả Phù', 'Hữu Bật']} />,
  'Lục sát': <Six color={R} names={['Địa Không', 'Địa Kiếp', 'Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh']} />,
  'Tuần': <Star name="Tuần" x={50} y={50} s={84} color={C} />, 'Triệt': <Star name="Triệt" x={50} y={50} s={84} color={C} />,
  'Vô chính diệu': <Board><rect x="27" y="3" width="22" height="22" rx="2" fill={BG} stroke={C} strokeWidth="2.500" strokeDasharray="4 3" /><rect x="51" y="75" width="22" height="22" rx="2" fill={G} /><Spark x={62} y={86} r={9} fill={K} /><Arrow from={[59, 71]} to={[42, 30]} color={GT} /></Board>,
  'Cách cục': <><path d="M20 26L52 18L80 48L46 80Z" fill="none" stroke={C} strokeWidth="2.500" strokeDasharray="4 4" />{([['Tử Vi', 20, 26], ['Thiên Phủ', 54, 18], ['Vũ Khúc', 82, 50], ['Thiên Tướng', 45, 80]] as const).map(([n, x, y]) => <g key={n}><circle cx={x} cy={y} r="16" fill={BG} /><Star name={n} x={x} y={y} s={26} /></g>)}</>,

  'Miếu': <Shine n={5} />, 'Vượng': <Shine n={4} />, 'Đắc': <Shine n={3} />, 'Bình hòa': <Shine n={2} />, 'Hãm': <Shine n={1} />,

  'Đồng cung': <><rect x="8" y="8" width="84" height="84" rx="6" fill={G} /><Spark x={36} y={38} r={21} fill={K} /><Spark x={66} y={65} r={19} fill={K} /><Spark x={72} y={28} r={9} fill={K} /></>,
  'Xung chiếu': <Board gold={[6]} cream={[0]}><Line chi={[6, 0]} /><Dots chi={[6, 0]} /></Board>,
  'Tam hợp': <Board gold={[6]} cream={[2, 10]}><Line chi={tamHop(6)} close /><Dots chi={tamHop(6)} /></Board>,
  'Tam phương tứ chính': <Board gold={[6]} cream={[2, 10, 0]}><Line chi={tamHop(6)} close /><Line chi={[6, 0]} /><Dots chi={[...tamHop(6), 0]} /></Board>,
  'Nhị hợp': <Board gold={[4]} cream={[9]}>{NHI_HOP_PAIRS.map((p) => <Line key={p[0]} chi={p} color={p[0] === 4 ? GT : '#9a7590'} />)}<Dots chi={[4, 9]} /></Board>,
  'Giáp': <Board gold={[3]} cream={[2, 4]}><path d="M31 38Q48 50 48 62Q48 74 31 86" transform="translate(0 -1)" fill="none" stroke={C} strokeWidth="3.500" strokeLinecap="round" /><Arrow from={[47, 62]} to={[29, 62]} color={C} /></Board>,
  'Tứ Sinh': <Board gold={[2, 8, 5, 11]}><Star name="Thiên Mã" x={50} y={50} s={38} color={C} /></Board>,
  'Tứ Bại': <Board gold={[0, 6, 3, 9]}><Star name="Đào Hoa" x={50} y={50} s={38} color={C} /></Board>,
  'Tứ Mộ': <Board gold={[4, 10, 1, 7]}><Star name="Mộ" x={50} y={50} s={38} color={C} /></Board>,

  'Đại vận': <Board gold={[5]} cream={[2, 3, 4]}><Count n={10} label="năm" /></Board>,
  'Tiểu vận': <Board gold={[8]}><Count n={1} label="năm" /></Board>,
  'Nguyệt vận': <Board gold={[10]}><Count n={1} label="tháng" /><path d="M88 55A8 8 0 1 0 94 65A6.500 6.500 0 1 1 88 55Z" fill={K} /></Board>,
  'Lưu niên đại hạn': <Board gold={[3]} cream={[6]}><path d="M28 56Q42 50 40 34" fill="none" stroke={C} strokeWidth="3.500" strokeDasharray="1 6" strokeLinecap="round" /><path d="M34 35L39.500 27L46 34Z" fill={C} /></Board>,
  'Sao lưu': <><Spark x={58} y={46} r={38} /><Txt x={58} y={54} size={22} fill={K}>L.</Txt><path d="M34 62L8 90M46 72L28 94M24 54L6 72" stroke={C} strokeWidth="4" strokeLinecap="round" /></>,
  'Tiền vận': <Life />, 'Hậu vận': <Life late />,
  'Thiên Thời': <Pie pct={60} />, 'Địa Lợi': <Pie pct={10} />, 'Nhân Hòa': <Pie pct={30} />,

  'Thiên định': <><path d="M32 46V32a18 18 0 0 1 36 0V46" fill="none" stroke={C} strokeWidth="8" /><rect x="18" y="44" width="64" height="48" rx="6" fill={G} /><Spark x={50} y={68} r={17} fill={K} /></>,
  'Nhân định': <><path d="M50 94V64" stroke={C} strokeWidth="8" strokeLinecap="round" /><path d="M50 64Q50 44 22 36" stroke={D} strokeWidth="8" fill="none" strokeLinecap="round" /><path d="M50 64Q50 42 72 32" stroke={G} strokeWidth="8" fill="none" strokeLinecap="round" /><path d="M64 17L90 24L73 45Z" fill={G} /><path d="M28 22L8 32L25 48Z" fill={D} /></>,
  'Nhân quả': <><path d="M6 72H94" stroke={C} strokeWidth="4" strokeLinecap="round" /><path d="M50 82V34" stroke={C} strokeWidth="5" strokeLinecap="round" /><path d="M50 60Q28 62 24 42Q46 40 50 60ZM50 50Q54 28 78 30Q76 52 50 50Z" fill={V} /><circle cx="50" cy="22" r="14" fill={G} /><path d="M50 10q2 -6 8 -7" stroke={C} strokeWidth="3" fill="none" strokeLinecap="round" /><ellipse cx="50" cy="87" rx="9" ry="6" fill={G} /></>,
  'Nghiệp': <><path d="M16 88L44 88L94 40Q86 30 76 38L40 74Z" fill={D} /><path transform="translate(30 60) scale(1.4)" d="M0 -38a8 8 0 1 1 0 16a8 8 0 0 1 0 -16ZM-9 -19H9V2H6V20H-6V2H-9Z" fill={G} /><path d="M6 90H94" stroke={C} strokeWidth="4" strokeLinecap="round" /></>,
  'Tàng thức': <><path d="M50 6L94 32H6Z" fill={C} /><rect x="12" y="36" width="76" height="56" rx="3" fill={D} />{[[26, 82], [38, 82], [50, 82], [62, 82], [74, 82], [32, 70], [44, 70], [56, 70], [68, 70], [38, 58], [50, 58], [62, 58], [44, 46]].map(([x, y]) => <ellipse key={`${x}${y}`} cx={x} cy={y} rx="4.200" ry="5.500" fill={G} />)}</>,
  'Thân – Khẩu – Ý': <><circle cx="50" cy="27" r="22" fill={G} /><path d="M41 28a9 9 0 1 1 14 7v5h-10v-5a9 9 0 0 1 -4 -7Z" fill={K} /><circle cx="26" cy="69" r="22" fill={C} /><path d="M12 68Q19 58 26 63Q33 58 40 68Q26 84 12 68Z" fill={BG} /><path d="M17 68.500H35" stroke={C} strokeWidth="2.500" /><circle cx="74" cy="69" r="22" fill={C} /><path d="M64 76V63a2.600 2.600 0 0 1 5 0V58a2.600 2.600 0 0 1 5 0V57a2.600 2.600 0 0 1 5 0V60a2.600 2.600 0 0 1 5 0V74Q84 83 75 83Q68 83 64 76Z" fill={BG} /></>,
  'Phúc đức': <><path d="M45 92Q48 74 47 58H53Q52 74 55 92Z" fill={C} /><circle cx="50" cy="28" r="22" fill={V} /><circle cx="28" cy="44" r="19" fill={V} /><circle cx="72" cy="44" r="19" fill={V} />{[[50, 24], [28, 44], [72, 44], [50, 48]].map(([x, y]) => <Heart key={`${x}${y}`} x={x} y={y} s={0.75} fill={G} />)}<path d="M16 92H84" stroke={C} strokeWidth="4" strokeLinecap="round" /></>,
  'Âm đức': <><path d="M24 6A17 17 0 1 0 40 30A14 14 0 1 1 24 6Z" fill={C} /><Spark x={82} y={16} r={6} fill={C} /><Heart x={58} y={46} s={1.7} /><path d="M10 72Q28 62 44 72H62Q68 72 66 78Q64 82 56 82H46H64L84 68Q92 64 94 70Q94 74 88 79L70 92Q66 95 60 95H10Z" fill={C} /></>,
  'Tri mệnh': <><path d="M4 50Q50 2 96 50Q50 98 4 50Z" fill={C} /><circle cx="50" cy="50" r="23" fill={BG} /><Spark x={50} y={50} r={18} /></>,
  'Thuận mệnh': <><path d="M48 8V62" stroke={C} strokeWidth="4" /><path d="M52 10Q88 28 80 58H52Z" fill={G} /><path d="M44 20Q26 36 20 58H44Z" fill={C} /><path d="M10 66H90Q84 84 70 84H28Q16 84 10 66Z" fill={C} /><path d="M4 94q8 -7 15.300 0t15.300 0t15.300 0t15.300 0t15.300 0t15.300 0" stroke={B} strokeWidth="4" fill="none" strokeLinecap="round" /></>,
  'Chế mệnh': <><path d="M8 26L46 62" stroke={C} strokeWidth="8" strokeLinecap="round" /><path d="M46 62L84 92" stroke={D} strokeWidth="6" strokeDasharray="1 11" strokeLinecap="round" /><path d="M46 62L80 26" stroke={G} strokeWidth="8" strokeLinecap="round" /><path d="M66 14L94 10L90 38Z" fill={G} /><circle cx="46" cy="62" r="9" fill={G} stroke={BG} strokeWidth="3" /></>,

  'Phái Nam': <Board>{SCATTER.map(([x, y], i) => <Spark key={i} x={x} y={y} r={5} />)}<Txt y={60} size={27}>100</Txt></Board>,
  'Phái Bắc': <Board>{[1, 5, 8, 10].map((c) => <Spark key={c} x={mid(c)[0]} y={mid(c)[1]} r={10} />)}<Txt y={60} size={27}>14</Txt></Board>,
  'Câu phú': <><rect x="16" y="14" width="68" height="72" fill={C} /><rect x="8" y="8" width="84" height="12" rx="6" fill={G} /><rect x="8" y="80" width="84" height="12" rx="6" fill={G} /><path d="M66 30V70M50 30V62M34 30V70" stroke={BG} strokeWidth="5" strokeLinecap="round" strokeDasharray="7 9" /></>,
}

/** night: hình nằm trên khối đêm, không theo sáng tối của trang */
export function TermArt({ term, night, className }: { term: string; night?: boolean; className?: string }) {
  return <svg viewBox="0 0 100 100" aria-hidden className={cn('term-art', night && 'term-night', className)} style={{ '--card': BG } as React.CSSProperties}>{ART[term] ?? <Spark x={50} y={50} r={34} />}</svg>
}
