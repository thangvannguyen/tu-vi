/* Mười hai bức tranh cho mười hai cung, khung 100 × 100, mảng màu phẳng theo lối tranh dân gian. Phần dưới y = 74 chừa cho tên cung */
import type { ReactNode } from 'react'

const G = '#ffc928', R = '#c9371f', C = '#fff0cc', P = '#2b0a24', M = '#9c2f78', V = '#2f7a55', B = '#2a5a94'
const Mirror = ({ children }: { children: ReactNode }) => <>{children}<g transform="matrix(-1 0 0 1 100 0)">{children}</g></>
const Face = ({ x, y, r = 9 }: { x: number; y: number; r?: number }) => (
  <g><circle cx={x} cy={y} r={r} fill={C} /><path d={`M${x - r * 0.5} ${y}h${r * 0.28}M${x + r * 0.22} ${y}h${r * 0.28}M${x - r * 0.22} ${y + r * 0.45}q${r * 0.22} ${r * 0.22} ${r * 0.44} 0`} stroke={P} strokeWidth="1.1" strokeLinecap="round" fill="none" /></g>
)
const Coin = ({ x, y, r }: { x: number; y: number; r: number }) => (
  <g><circle cx={x} cy={y} r={r} fill={G} stroke={P} strokeWidth="2" /><circle cx={x} cy={y} r={r * 0.78} fill="none" stroke={P} strokeWidth="1.1" /><rect x={x - r * 0.27} y={y - r * 0.27} width={r * 0.54} height={r * 0.54} fill={R} stroke={P} strokeWidth="1.6" /></g>
)
const Waves = ({ y, color }: { y: number; color: string }) => <path d={`M-5 ${y}${'q5.5 -6 11 0t11 0'.repeat(5)}`} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />
const NonLa = ({ x, y, body }: { x: number; y: number; body: string }) => (
  <g><path d={`M${x - 17} 76C${x - 16} ${y + 22} ${x - 8} ${y + 17} ${x} ${y + 17}C${x + 8} ${y + 17} ${x + 16} ${y + 22} ${x + 17} 76Z`} fill={body} /><Face x={x} y={y + 9} r={8.5} /><path d={`M${x - 19} ${y + 6}L${x} ${y - 13}L${x + 19} ${y + 6}Q${x} ${y + 11} ${x - 19} ${y + 6}Z`} fill={G} stroke={P} strokeWidth="1.6" strokeLinejoin="round" /><path d={`M${x - 12} ${y}Q${x} ${y + 4} ${x + 12} ${y}M${x - 6} ${y - 6}Q${x} ${y - 4} ${x + 6} ${y - 6}`} fill="none" stroke={P} strokeWidth=".9" /></g>
)
const Leaf = ({ x, y, a, color = '#8fd08a' }: { x: number; y: number; a: number; color?: string }) => <path d="M0 0Q9 -6 21 0Q9 5 0 0Z" fill={color} transform={`translate(${x} ${y}) rotate(${a})`} />

const ART: Record<string, { bg: string; ink: string; art: ReactNode }> = {
  // Người ngồi giữa vầng hào quang
  'Mệnh': { bg: G, ink: P, art: <>
    <circle cx="50" cy="38" r="29" fill={R} /><path d={Array.from({ length: 24 }, (_, i) => { const a = (i * Math.PI) / 12; return `M${50 + 32 * Math.cos(a)} ${38 + 32 * Math.sin(a)}L${50 + 37 * Math.cos(a)} ${38 + 37 * Math.sin(a)}` }).join('')} stroke={R} strokeWidth="2.4" />
    <path d="M20 76C22 56 36 48 50 48C64 48 78 56 80 76Z" fill={P} /><path d="M42 48L50 60L58 48Z" fill={C} />
    <circle cx="50" cy="19" r="5" fill={P} /><circle cx="50" cy="33" r="13" fill={P} /><Face x={50} y={37} r={11} /></> },
  // Cha đội khăn đóng, mẹ vấn khăn
  'Phụ Mẫu': { bg: M, ink: C, art: <>
    <path d="M8 76C9 56 20 48 33 48S57 56 58 76Z" fill={B} /><path d="M27 48L33 57L39 48Z" fill={C} /><Face x={33} y={35} r={11.5} /><path d="M20 31C20 16 46 16 46 31C38 25 28 25 20 31Z" fill={P} /><path d="M29 45Q33 56 37 45Z" fill="#fff" />
    <path d="M43 76C44 58 54 51 67 51S91 58 92 76Z" fill={G} /><path d="M61 51L67 60L73 51Z" fill={C} /><circle cx="67" cy="36" r="14.5" fill={R} /><Face x={67} y={40} r={11} /><path d="M56 37Q67 24 78 37Q67 31 56 37Z" fill={P} /></> },
  // Cây đa gốc lớn, tán che cả nhà
  'Phúc Đức': { bg: V, ink: C, art: <>
    <circle cx="74" cy="20" r="11" fill={G} />
    <path d="M42 76C47 62 45 52 40 42H60C55 52 53 62 58 76Z" fill={P} /><Mirror><path d="M42 76Q34 70 20 76ZM45 52Q34 46 26 40L29 37Q38 44 47 45Z" fill={P} /></Mirror>
    {[[26, 36, 15], [42, 24, 17], [61, 26, 16], [75, 38, 14], [50, 38, 15]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? '#8fd08a' : '#5fb078'} />)}
    {[[24, 48], [38, 50], [64, 49], [77, 50]].map(([x, y]) => <g key={x}><path d={`M${x} ${y - 7}v7`} stroke={P} strokeWidth="1.2" /><rect x={x - 3.5} y={y} width="7" height="9" rx="3" fill={R} /></g>)}</> },
  // Nhà ngói mái cong
  'Điền Trạch': { bg: R, ink: C, art: <>
    <circle cx="50" cy="26" r="18" fill={G} /><rect x="22" y="48" width="56" height="28" fill={C} />
    <path d="M30 28H70C74 40 84 47 95 45C90 54 82 54 76 54H24C18 54 10 54 5 45C16 47 26 40 30 28Z" fill={P} /><path d="M36 32L28 51M43 32L39 51M50 32V51M57 32L61 51M64 32L72 51" stroke={M} strokeWidth="1.6" />
    <rect x="42" y="56" width="16" height="20" fill={P} /><path d="M50 56v20" stroke={G} strokeWidth="1.4" /><Mirror><rect x="27" y="58" width="10" height="10" fill={B} /><path d="M32 58v10M27 63h10" stroke={C} strokeWidth="1.2" /></Mirror></> },
  // Mũ cánh chuồn
  'Quan Lộc': { bg: C, ink: P, art: <>
    <circle cx="50" cy="38" r="31" fill={R} /><Mirror><path d="M66 46C76 36 90 36 98 42C96 52 80 54 66 51Z" fill={P} /><path d="M71 47Q83 41 93 44" stroke={G} strokeWidth="1.4" fill="none" /></Mirror>
    <path d="M36 40C34 16 42 11 50 11S66 16 64 40Z" fill={P} /><path d="M28 58C28 36 40 31 50 31S72 36 72 58Z" fill="#4a1640" /><rect x="26" y="54" width="48" height="9" rx="2" fill={P} /><path d="M27 58.500H73" stroke={G} strokeWidth="1.6" />
    <path d="M50 36L56 44L50 52L44 44Z" fill={G} /><circle cx="50" cy="44" r="2.6" fill={R} /><circle cx="50" cy="20" r="3" fill={G} /></> },
  // Ba người bạn đội nón lá
  'Nô Bộc': { bg: M, ink: C, art: <><NonLa x={24} y={34} body={V} /><NonLa x={76} y={34} body={B} /><NonLa x={50} y={27} body={R} /></> },
  // Thuyền buồm ra khơi
  'Thiên Di': { bg: B, ink: C, art: <>
    <circle cx="76" cy="21" r="10" fill={C} /><path d="M48 10V58" stroke={P} strokeWidth="2.6" /><path d="M46 12C22 22 18 40 22 54H46Z" fill={R} /><path d="M46 22L27 28M46 33L21 38M46 44L20 47" stroke={P} strokeWidth="1.2" /><path d="M51 16C66 26 72 40 72 54H51Z" fill={G} /><path d="M51 28L64 32M51 40L70 43" stroke={P} strokeWidth="1.2" />
    <path d="M10 57H90C86 68 78 72 70 72H28C20 72 13 67 10 57Z" fill={P} /><circle cx="78" cy="62.500" r="2.400" fill={G} /><Waves y={71} color={C} /><Waves y={77} color="#6fa3d8" /></> },
  // Hồ lô thuốc và lá
  'Tật Ách': { bg: G, ink: P, art: <>
    <Leaf x={62} y={34} a={-38} color={V} /><Leaf x={66} y={44} a={-6} color={V} /><Leaf x={38} y={34} a={-142} color={V} /><Leaf x={34} y={44} a={186} color={V} />
    <circle cx="50" cy="56" r="20" fill={R} /><circle cx="50" cy="29" r="12.500" fill={R} /><path d="M46 9H54L53 18H47Z" fill={P} /><path d="M37 39Q50 46 63 39" stroke={P} strokeWidth="4" fill="none" strokeLinecap="round" /><path d="M58 43Q66 52 62 62" stroke={P} strokeWidth="2" fill="none" />
    <circle cx="50" cy="57" r="13" fill={C} /><path d="M50 66V56" stroke={V} strokeWidth="2" /><Leaf x={50} y={62} a={-60} color={V} /><Leaf x={50} y={62} a={-120} color={V} /></> },
  // Xâu tiền cổ
  'Tài Bạch': { bg: R, ink: C, art: <><path d="M50 4V74" stroke={P} strokeWidth="2.4" /><Coin x={29} y={50} r={19} /><Coin x={71} y={50} r={19} /><Coin x={50} y={27} r={20} /></> },
  // Em bé tóc trái đào, chong chóng
  'Tử Tức': { bg: C, ink: P, art: <>
    <path d="M80 34V74" stroke={P} strokeWidth="2" />{[0, 90, 180, 270].map((a, i) => <path key={a} d="M0 0C2 -8 10 -14 16 -12C15 -5 9 0 0 0Z" fill={i % 2 ? G : B} transform={`translate(80 30) rotate(${a})`} />)}<circle cx="80" cy="30" r="2.400" fill={R} />
    <path d="M18 76C19 62 28 56 41 56S63 62 64 76Z" fill={R} /><path d="M41 56L49 65L41 74L33 65Z" fill={G} />
    <circle cx="20" cy="22" r="6.500" fill={P} /><circle cx="62" cy="22" r="6.500" fill={P} /><circle cx="41" cy="37" r="22" fill="#ffdcae" stroke={P} strokeWidth="1.6" /><path d="M32 17.500Q41 30 50 17.500Q41 12 32 17.500Z" fill={P} />
    <circle cx="33" cy="37" r="2.200" fill={P} /><circle cx="49" cy="37" r="2.200" fill={P} /><circle cx="28" cy="44" r="3.600" fill="#f08a6a" /><circle cx="54" cy="44" r="3.600" fill="#f08a6a" /><path d="M36 46Q41 51 46 46" stroke={P} strokeWidth="1.8" fill="none" strokeLinecap="round" /></> },
  // Đôi uyên ương
  'Phu Thê': { bg: B, ink: C, art: <>
    <path d="M50 27C44 15 28 18 32 30C34 37 44 42 50 47C56 42 66 37 68 30C72 18 56 15 50 27Z" fill={R} />
    <path d="M4 50C6 70 36 74 44 60C47 54 46 46 41 44C34 41 30 47 31 53C22 58 12 56 4 50Z" fill={G} /><path d="M12 56C18 64 28 64 32 57C26 52 18 52 12 56Z" fill={V} /><path d="M31 44C34 37 44 40 44 47Z" fill={V} /><circle cx="39" cy="48" r="1.700" fill={P} /><path d="M45 49L51 52L44 54Z" fill={R} />
    <g transform="matrix(-1 0 0 1 100 0)"><path d="M4 50C6 70 36 74 44 60C47 54 46 46 41 44C34 41 30 47 31 53C22 58 12 56 4 50Z" fill={C} /><path d="M12 56C18 64 28 64 32 57C26 52 18 52 12 56Z" fill={M} /><circle cx="39" cy="48" r="1.700" fill={P} /><path d="M45 49L51 52L44 54Z" fill={R} /></g>
    <Waves y={71} color={C} /><Waves y={77} color="#6fa3d8" /></> },
  // Khóm tre chung gốc
  'Huynh Đệ': { bg: V, ink: C, art: <>
    <circle cx="28" cy="24" r="13" fill={R} />
    {[[36, 14, 7], [50, 0, 8], [65, 20, 7]].map(([x, y, w]) => <g key={x}><rect x={x - w / 2} y={y} width={w} height={78 - y} fill="#8fd08a" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${x - w / 2 - 1.500} ${y + 14 + i * 17}h${w + 3}`} stroke={P} strokeWidth="1.8" />)}</g>)}
    <Leaf x={54} y={18} a={-28} color={C} /><Leaf x={54} y={18} a={14} color={G} /><Leaf x={69} y={38} a={-20} color={G} /><Leaf x={69} y={38} a={28} color={C} /><Leaf x={32} y={48} a={200} color={C} /><Leaf x={32} y={48} a={158} color={G} /><Leaf x={46} y={36} a={196} color={G} /></> },
  // Đồng hồ cát giữa vòng mặt trời, mặt trăng (dùng ở trang sao, không nằm trong 12 cung)
  'Hạn': { bg: M, ink: C, art: <>
    <circle cx="50" cy="38" r="33" fill={P} /><path d="M50 5A33 33 0 0 1 50 71Z" fill={G} />
    <path d="M36 16H64C64 30 55 34 52 39C55 44 64 48 64 62H36C36 48 45 44 48 39C45 34 36 30 36 16Z" fill={C} stroke={P} strokeWidth="2" /><path d="M40 24H60C58 31 53 33 50 38C47 33 42 31 40 24ZM39 60C41 53 47 52 50 47C53 52 59 53 61 60Z" fill={R} /><path d="M50 38V48" stroke={R} strokeWidth="1.6" />
    <rect x="31" y="10" width="38" height="7" rx="2" fill={R} stroke={P} strokeWidth="2" /><rect x="31" y="61" width="38" height="7" rx="2" fill={R} stroke={P} strokeWidth="2" /></> },
}

/** Tranh và tên của một cung, phủ kín ô chứa nó */
export function CungArt({ cung }: { cung: string }) {
  const { bg, ink, art } = ART[cung]
  return (
    <span className="absolute inset-0" style={{ background: bg, color: ink }}>
      <svg viewBox="0 0 100 100" aria-hidden className="absolute inset-0 size-full">{art}<rect y="75" width="100" height="25" fill={bg} /></svg>
      <span className="absolute inset-x-0 bottom-0 flex h-1/4 items-center justify-center font-heading text-[clamp(.8rem,3.5vw,1.35rem)] leading-none font-bold whitespace-nowrap lg:text-[clamp(1rem,1.5vw,1.35rem)]">{cung}</span>
    </span>
  )
}

/** Chỉ tranh, không tên: khung 100 × 76 */
export function CungPicture({ cung, className }: { cung: string; className?: string }) {
  return <svg viewBox="0 0 100 76" preserveAspectRatio="xMidYMid slice" aria-hidden className={className} style={{ background: ART[cung].bg }}>{ART[cung].art}</svg>
}
