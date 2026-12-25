/* 12 con giáp, khung tròn 100 × 100, cùng lối tranh với 12 cung (cung-art): mảng phẳng, mắt chấm, má hồng, mỗi bé ôm một món.
   Theo thứ tự Chi; Việt Nam: Sửu là trâu, Mão là mèo */
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

const G = '#ffc928', R = '#c9371f', C = '#fff0cc', P = '#2b0a24', M = '#9c2f78', V = '#2f7a55', B = '#2a5a94', SKIN = '#ffdcae', LEAF = '#8fd08a', ROSE = '#f08a6a'
const INK = { stroke: P, strokeWidth: 1.8, strokeLinejoin: 'round', strokeLinecap: 'round' } as const
const Two = ({ children }: { children: ReactNode }) => <>{children}<g transform="matrix(-1 0 0 1 100 0)">{children}</g></>
/** Mắt chấm và má hồng */
const Eyes = ({ y = 46, x = 12, cheek = ROSE }: { y?: number; x?: number; cheek?: string }) => <Two><circle cx={50 - x} cy={y} r="3.600" fill={P} /><circle cx={49 - x} cy={y - 1.3} r="1.200" fill="#fff" /><circle cx={50 - x - 6} cy={y + 9} r="4.400" fill={cheek} /></Two>
const Smile = ({ y, w = 5 }: { y: number; w?: number }) => <path d={`M${50 - w * 1.5} ${y}Q${50 - w * 0.75} ${y + w} 50 ${y}Q${50 + w * 0.75} ${y + w} ${50 + w * 1.5} ${y}`} fill="none" {...INK} />
const Whisk = ({ y }: { y: number }) => <Two><path d={`M24 ${y}L12 ${y - 2}M25 ${y + 5}L14 ${y + 7}`} {...INK} strokeWidth="1.400" /></Two>
/** Thân áo, món đồ ôm trước ngực, hai tay đặt lên */
const Body = ({ coat, paw, children }: { coat: string; paw: string; children: ReactNode }) => <><path d="M17 104C17 80 31 70 50 70S83 80 83 104Z" fill={coat} {...INK} />{children}<Two><circle cx="34" cy="85" r="5.500" fill={paw} {...INK} /></Two></>

const ART: { bg: string; art: ReactNode }[] = [
  // Tý: chuột ôm miếng phô mai
  { bg: G, art: <>
    <Body coat={R} paw="#b3a3bd"><path d="M32 92L56 75Q68 78 68 86V92Z" fill={C} {...INK} /><path d="M32 92L68 86V95H32Z" fill="#ffe08a" {...INK} /><circle cx="54" cy="83" r="2.600" fill={G} /></Body>
    <Two><circle cx="25" cy="27" r="15" fill="#b3a3bd" {...INK} /><circle cx="25" cy="27" r="9" fill="#f7a99b" /></Two><ellipse cx="50" cy="48" rx="28" ry="25" fill="#b3a3bd" {...INK} /><ellipse cx="50" cy="60" rx="12" ry="9" fill={C} /><Eyes /><Whisk y={54} /><path d="M46.500 62h7v5.500q-3.500 1.500 -7 0Z" fill="#fff" {...INK} strokeWidth="1.300" /><path d="M50 62v5" {...INK} strokeWidth="1" /><ellipse cx="50" cy="56" rx="4.200" ry="3.200" fill={R} /></> },
  // Sửu: trâu ôm bó lúa
  { bg: R, art: <>
    <Body coat={G} paw="#8292b5"><path d="M50 96C44 86 38 80 33 77M50 96C48 86 46 80 44 74M50 96C52 86 54 80 56 74M50 96C56 86 62 80 67 77" fill="none" stroke={V} strokeWidth="4" strokeLinecap="round" /><path d="M43 88h14" stroke={R} strokeWidth="4" strokeLinecap="round" /></Body>
    <Two><path d="M35 29C23 32 13 26 16 13C21 21 30 21 41 18Z" fill={C} {...INK} /><path d="M27 40Q12 34 9 45Q19 54 30 48Z" fill="#8292b5" {...INK} /></Two><ellipse cx="50" cy="43" rx="26" ry="26" fill="#8292b5" {...INK} /><path d="M42 19Q50 33 58 19Q50 14 42 19Z" fill={P} /><Eyes y={42} x={13} /><ellipse cx="50" cy="59" rx="18" ry="11" fill={SKIN} {...INK} /><Two><ellipse cx="43.500" cy="57" rx="2.200" ry="2.800" fill={P} /></Two><path d="M44 64Q50 68 56 64" fill="none" {...INK} /></> },
  // Dần: hổ ôm trống
  { bg: B, art: <>
    <Body coat={R} paw="#f6a03a"><path d="M35 78H65V94H35Z" fill={M} {...INK} /><path d="M35 82L42 92L50 82L58 92L65 82" fill="none" stroke={G} strokeWidth="1.800" /><ellipse cx="50" cy="78" rx="15" ry="4.500" fill={C} {...INK} /></Body>
    <Two><circle cx="26" cy="24" r="10.500" fill="#f6a03a" {...INK} /><circle cx="26.500" cy="25" r="5.500" fill={C} /></Two><ellipse cx="50" cy="46" rx="30" ry="26" fill="#f6a03a" {...INK} /><path d="M43 26h14M45 32h10M50 25v13" {...INK} strokeWidth="3.200" /><Two><path d="M21 42L29 44M21 51L27 51.500" {...INK} strokeWidth="3.200" /></Two><Two><ellipse cx="44.500" cy="59" rx="8" ry="7" fill={C} /></Two><Eyes y={45} x={13} /><Smile y={58} w={4.6} /><Two><path d="M44 60.500L45.500 64.500L47.300 60.500Z" fill="#fff" {...INK} strokeWidth="1" /></Two><path d="M45.500 52.500Q50 50 54.500 52.500Q53 57 50 57.500Q47 57 45.500 52.500Z" fill={R} {...INK} strokeWidth="1.200" /></> },
  // Mão: mèo tam thể ôm cá
  { bg: M, art: <>
    <Body coat={G} paw={C}><path d="M30 85Q42 73 57 83L71 74Q67 85 71 96L57 87Q42 97 30 85Z" fill="#7fb2e5" {...INK} /><circle cx="42" cy="84" r="1.600" fill={P} /><path d="M49 80q3 5 0 10M55 82q2 3 0 6" fill="none" {...INK} strokeWidth="1.200" /></Body>
    <path d="M23 42L21 10L46 24Z" fill="#f6a03a" {...INK} /><path d="M77 42L79 10L54 24Z" fill="#5a3a55" {...INK} /><path d="M28 27L27 18L36 24ZM72 27L73 18L64 24Z" fill="#f7a99b" /><ellipse cx="50" cy="47" rx="30" ry="25" fill={C} {...INK} /><path d="M22 38C27 26 37 22 47 22.200C46 34 36 42 22 38Z" fill="#f6a03a" /><path d="M78 38C73 26 63 22 55 22.400C57 34 65 41 78 38Z" fill="#5a3a55" /><ellipse cx="50" cy="47" rx="30" ry="25" fill="none" {...INK} /><Eyes y={47} x={13} /><Whisk y={52} /><Smile y={58} w={4.4} /><path d="M46.500 53.500H53.500L50 57.500Z" fill={R} {...INK} strokeWidth="1.200" /></> },
  // Thìn: rồng ôm ngọc
  { bg: C, art: <>
    <Two><circle cx="18" cy="38" r="8" fill={R} /><circle cx="16" cy="51" r="8" fill={R} /><circle cx="22" cy="63" r="8" fill={R} /><circle cx="27" cy="27" r="8" fill={R} /></Two>
    <Body coat={V} paw="#7ccb95"><circle cx="50" cy="85" r="11" fill={G} {...INK} /><path d="M50 78Q56 84 50 87Q45 90 50 93" fill="none" stroke={R} strokeWidth="2.600" strokeLinecap="round" /><circle cx="45.500" cy="81" r="2" fill="#fff" /></Body>
    <Two><path d="M38 26C31 21 33 14 28 6C26 12 22 13 17 10C18 19 25 23 31 30Z" fill={G} {...INK} /></Two><ellipse cx="50" cy="45" rx="27" ry="25" fill="#7ccb95" {...INK} /><path d="M50 19L57 27L50 34L43 27Z" fill={G} {...INK} strokeWidth="1.400" /><Eyes y={43} x={13} /><Two><path d="M31 37Q36 31 43 36" fill="none" stroke={V} strokeWidth="3.400" strokeLinecap="round" /></Two><ellipse cx="50" cy="59" rx="17" ry="10" fill="#c5ecc0" {...INK} /><Two><circle cx="44" cy="56" r="1.900" fill={P} /><path d="M35 62C27 60 27 71 18 69" fill="none" stroke={P} strokeWidth="4.800" strokeLinecap="round" /><path d="M35 62C27 60 27 71 18 69" fill="none" stroke={G} strokeWidth="2.400" strokeLinecap="round" /></Two><path d="M42 62Q50 68 58 62" fill="none" {...INK} /></> },
  // Tỵ: rắn cuộn tròn, cài hoa
  { bg: G, art: <>
    <ellipse cx="50" cy="90" rx="38" ry="12" fill={V} {...INK} /><ellipse cx="50" cy="78" rx="29" ry="11" fill="#4fa277" {...INK} /><Two><path d="M26 90l5 -4l5 4l-5 4ZM42 92l5 -4l3 2.500v5L47 96Z" fill={G} /><circle cx="33" cy="79" r="2.600" fill={G} /><circle cx="43" cy="83" r="2.600" fill={G} /></Two>
    <path d="M38 56Q36 70 40 76Q50 81 60 76Q64 70 62 56Z" fill={C} {...INK} /><path d="M39.500 69Q50 73 60.500 69" fill="none" {...INK} strokeWidth="1.300" /><ellipse cx="50" cy="41" rx="28" ry="24" fill="#7ccb95" {...INK} /><path d="M50 55V64M50 64l-4 5M50 64l4 5" fill="none" stroke={R} strokeWidth="2.600" strokeLinecap="round" /><Eyes y={42} x={14} /><path d="M41 52Q50 59 59 52" fill="none" {...INK} /><Two><circle cx="47.500" cy="46" r="1.100" fill={P} /></Two><g transform="translate(66 21)">{[0, 72, 144, 216, 288].map((a) => <circle key={a} cy="-5" r="4.200" fill={R} transform={`rotate(${a})`} />)}<circle r="3.200" fill={C} /></g></> },
  // Ngọ: ngựa ôm cà rốt
  { bg: V, art: <>
    <Two><circle cx="26" cy="32" r="9" fill={P} /><circle cx="22" cy="45" r="9" fill={P} /><circle cx="24" cy="58" r="8" fill={P} /></Two>
    <Body coat={R} paw="#c9804f"><path d="M34 86Q52 74 66 80Q64 92 34 86Z" fill="#f28a2a" {...INK} /><path d="M66 80L74 74M66 81L76 81M66 82L73 88" stroke={LEAF} strokeWidth="3" strokeLinecap="round" /><path d="M47 81l2 4M55 79l2 4" {...INK} strokeWidth="1.200" /></Body>
    <Two><path d="M33 28L28 7Q41 11 44 22Z" fill="#c9804f" {...INK} /><path d="M35 22L32 13Q38 15 40 21Z" fill="#f7a99b" /></Two><ellipse cx="50" cy="42" rx="24" ry="25" fill="#c9804f" {...INK} /><path d="M46 28H54L56 54H44Z" fill={C} /><path d="M38 21Q42 34 50 31Q58 34 62 21Q50 8 38 21Z" fill={P} /><Eyes y={42} x={14} /><ellipse cx="50" cy="60" rx="18" ry="11.500" fill={SKIN} {...INK} /><Two><ellipse cx="43.500" cy="57.500" rx="2" ry="2.600" fill={P} /></Two><path d="M43 64Q50 69 57 64" fill="none" {...INK} /></> },
  // Mùi: dê bông ôm lá non
  { bg: R, art: <>
    <Body coat={B} paw={C}><path d="M50 97V80" stroke={V} strokeWidth="3" strokeLinecap="round" /><path d="M50 88Q36 88 36 76Q49 76 50 88ZM50 88Q64 88 64 76Q51 76 50 88Z" fill={LEAF} {...INK} /></Body>
    <Two>{([[8.6, P], [5.4, G]] as const).map(([w, c]) => <path key={c} d="M35 24C25 8 9 18 11 32C13 42 25 41 24 32" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" />)}<path d="M29 44Q15 42 12 52Q23 59 32 52Z" fill={SKIN} {...INK} /></Two><path d="M43 66Q44 78 50 81Q56 78 57 66Z" fill="#fff" {...INK} /><ellipse cx="50" cy="46" rx="24" ry="25" fill={C} {...INK} /><path d="M31 33A7 7 0 0 1 36 21A8 8 0 0 1 50 16A8 8 0 0 1 64 21A7 7 0 0 1 69 33A6 6 0 0 1 58 34A8 8 0 0 1 42 34A6 6 0 0 1 31 33Z" fill="#fff" {...INK} /><Eyes y={47} x={13} /><Smile y={60} w={4} /><path d="M46.500 55H53.500L50 59.500Z" fill={ROSE} {...INK} strokeWidth="1.200" /></> },
  // Thân: khỉ ôm quả đào
  { bg: G, art: <>
    <Body coat={B} paw={SKIN}><path d="M50 78C40 70 33 80 38 88Q43 95 50 96Q57 95 62 88C67 80 60 70 50 78Z" fill="#f7a08c" {...INK} /><path d="M50 78Q46 86 50 91" fill="none" {...INK} strokeWidth="1.300" /><path d="M50 77Q56 69 65 72Q60 80 50 77Z" fill={V} {...INK} strokeWidth="1.300" /></Body>
    <Two><circle cx="19" cy="46" r="10.500" fill="#96552f" {...INK} /><circle cx="19.500" cy="46" r="6" fill={SKIN} /></Two><path d="M41 22Q42 10 52 9Q49 14 59 22Z" fill="#96552f" {...INK} /><ellipse cx="50" cy="45" rx="29" ry="26" fill="#96552f" {...INK} /><path d="M50 35C44 25 26 28 27 43C27 50 32 52 32 57Q36 67 50 67T68 57C68 52 73 50 73 43C74 28 56 25 50 35Z" fill={SKIN} /><Eyes y={45} x={12} /><Two><circle cx="48" cy="52" r="1.100" fill={P} /></Two><path d="M41 57Q50 60 59 57Q57 65 50 65T41 57Z" fill={R} {...INK} strokeWidth="1.500" /></> },
  // Dậu: gà ôm bắp ngô
  { bg: B, art: <>
    <Body coat="#f6a03a" paw={C}><path d="M50 73C58 78 59 90 50 97C41 90 42 78 50 73Z" fill={G} {...INK} /><path d="M46 80h8M45 85h10M46 90h8M50 76v18" {...INK} strokeWidth="1" /><path d="M50 98Q36 96 38 82Q46 88 50 98ZM50 98Q64 96 62 82Q54 88 50 98Z" fill={LEAF} {...INK} strokeWidth="1.400" /></Body>
    <path d="M36 26C28 20 33 10 40 15C40 5 52 3 53 12C60 6 70 14 63 26Z" fill={R} {...INK} /><ellipse cx="50" cy="46" rx="26" ry="25" fill={C} {...INK} /><Two><path d="M49.500 60Q40 60 42 68Q47 74 50 66Z" fill={R} {...INK} strokeWidth="1.400" /></Two><Eyes y={44} x={14} /><path d="M41 52Q50 44 59 52Q50 56 41 52Z" fill={G} {...INK} /><path d="M43 53Q50 62 57 53Q50 56 43 53Z" fill="#f28a2a" {...INK} /></> },
  // Tuất: chó ôm khúc xương
  { bg: M, art: <>
    <Body coat={V} paw="#f8c46a"><path d="M39 82A5 5 0 1 0 32 86A5 5 0 1 0 39 90H61A5 5 0 1 0 68 86A5 5 0 1 0 61 82Z" fill="#fff" {...INK} /></Body>
    <ellipse cx="50" cy="45" rx="28" ry="26" fill="#f8c46a" {...INK} /><path d="M50 19.500Q45 34 42 48H58Q55 34 50 19.500Z" fill={C} /><ellipse cx="50" cy="58" rx="15" ry="11" fill={C} /><Two><path d="M36 21C20 13 9 29 13 48C15 60 28 58 29 46C29 36 34 30 36 21Z" fill="#96552f" {...INK} /></Two><Eyes y={45} x={12} /><path d="M46 61H54V66Q54 70.500 50 70.500T46 66Z" fill="#f2705f" {...INK} strokeWidth="1.300" /><Smile y={60} w={5} /><path d="M44.500 53Q50 50 55.500 53Q54 58.500 50 59Q46 58.500 44.500 53Z" fill={P} /></> },
  // Hợi: lợn ôm thỏi vàng, má xoáy như tranh Đông Hồ
  { bg: V, art: <>
    <Body coat={R} paw="#f9b9b4"><path d="M31 80Q36 86 42 84Q43 77 50 77T58 84Q64 86 69 80Q68 95 60 95H40Q32 95 31 80Z" fill={G} {...INK} /><path d="M42 84Q50 88 58 84" fill="none" {...INK} strokeWidth="1.400" /></Body>
    <Two><path d="M40 23Q24 8 15 14Q14 32 26 39Z" fill="#ef8f93" {...INK} /></Two><ellipse cx="50" cy="46" rx="31" ry="26" fill="#f9b9b4" {...INK} /><Eyes y={43} x={14} cheek="none" /><Two><path d="M27 58C22 54 25 48 30 50C34 52 32 57 29 55.500" fill="none" stroke={R} strokeWidth="2" strokeLinecap="round" /></Two><ellipse cx="50" cy="54" rx="12.500" ry="9" fill="#ef8f93" {...INK} /><Two><ellipse cx="45.500" cy="54" rx="2.200" ry="3.400" fill={P} /></Two><path d="M44 66Q50 70 56 66" fill="none" {...INK} /></> },
]

export const ConGiap = ({ chi, className }: { chi: number; className?: string }) => <svg viewBox="0 0 100 100" aria-hidden className={cn('rounded-full', className)} style={{ background: ART[chi].bg }}>{ART[chi].art}</svg>
