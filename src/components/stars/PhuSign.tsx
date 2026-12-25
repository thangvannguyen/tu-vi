/* Hình riêng cho từng phụ tinh, vẽ theo nghĩa của sao trong sách. Khung 100 × 100, một màu mực, chỗ khoét lấy màu nền --card.
   Sao đi cặp (Tả Hữu, Khôi Việt, La Võng…) vẽ thành đôi. Vòng Tràng Sinh là một cái cây đi hết vòng đời. */
import type { ReactNode } from 'react'

const ink = 'currentColor', cut = 'var(--card)'
/* f: mảng mực, l: nét mực, k: mảng khoét, x: nét khoét, o: chấm mực, h: chấm khoét */
const f = (d: string) => <path d={d} fill={ink} fillRule="evenodd" />
const l = (d: string, w = 6) => <path d={d} stroke={ink} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none" />
const k = (d: string) => <path d={d} fill={cut} />
const x = (d: string, w = 4) => <path d={d} stroke={cut} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none" />
const o = (cx: number, cy: number, r: number) => <circle cx={cx} cy={cy} r={r} fill={ink} />
const h = (cx: number, cy: number, r: number) => <circle cx={cx} cy={cy} r={r} fill={cut} />
const flip = (c: ReactNode) => <g transform="matrix(-1 0 0 1 100 0)">{c}</g>
const both = (c: ReactNode) => <>{c}{flip(c)}</>
const spin = (n: number, c: ReactNode) => Array.from({ length: n }, (_, i) => <g key={i} transform={`rotate(${(i * 360) / n} 50 50)`}>{c}</g>)

const coin = (cx: number, cy: number, r: number) => <>{o(cx, cy, r)}<circle cx={cx} cy={cy} r={r * 0.74} fill="none" stroke={cut} strokeWidth={r * 0.1} /><rect x={cx - r * 0.27} y={cy - r * 0.27} width={r * 0.54} height={r * 0.54} fill={cut} /></>
const star = (cx: number, cy: number, r: number) => `M${cx} ${cy - r}Q${cx + r * 0.2} ${cy - r * 0.2} ${cx + r} ${cy}Q${cx + r * 0.2} ${cy + r * 0.2} ${cx} ${cy + r}Q${cx - r * 0.2} ${cy + r * 0.2} ${cx - r} ${cy}Q${cx - r * 0.2} ${cy - r * 0.2} ${cx} ${cy - r}Z`
/** Tấm khiên của bộ Tam Giải, viền khoét để tách khỏi hình phía sau */
const SHIELD = 'M50 12C58 19 67 22 77 22V50C77 71 66 85 50 94C34 85 23 71 23 50V22C33 22 42 19 50 12Z'
const shield = <path d={SHIELD} fill={ink} stroke={cut} strokeWidth="4" />
/** Người nửa thân */
const bust = <>{o(50, 54, 15)}{f('M18 96C19 78 32 71 50 71S81 78 82 96Z')}</>
/** Tả Phù, Hữu Bật: người đỡ một vì sao */
const aide = <>{o(24, 34, 14)}{f('M6 92C6 64 10 52 24 52C34 52 40 58 46 62L64 56L68 64L46 76L42 74V92Z')}{f(star(76, 36, 21))}</>
/** Tứ Đức: hai bàn tay nâng */
const hands = both(f('M48 94H30C24 82 8 74 4 56C10 52 16 56 20 64C28 66 40 72 48 82Z'))
/** Mặt đất của vòng Tràng Sinh */
const soil = l('M12 90H88', 7)
const leaf = (cx: number, cy: number, a: number, s = 1) => <path d="M0 0Q12 -16 34 0Q12 14 0 0Z" fill={ink} transform={`translate(${cx} ${cy}) rotate(${a}) scale(${s})`} />
const bare = <>{f('M43 90C46 70 46 56 44 44H56C54 56 54 70 57 90Z')}{l('M50 50V16M50 50L24 28M50 42L74 20M37 39L34 22M62 31L80 34', 6)}</>

const ART: Record<string, ReactNode> = {
  /* ---------- Tứ Hóa ---------- */
  // Lộc do mình làm ra: đồng tiền nảy mầm
  'hoa-loc': <>{l('M50 46V22', 6)}{leaf(50, 28, -28, 1.1)}{leaf(50, 28, 208, 1.1)}{coin(50, 68, 28)}</>,
  // Cờ lệnh
  'hoa-quyen': <>{l('M22 8V94', 8)}{f('M28 10L94 36L28 62Z')}{h(46, 36, 9)}</>,
  // Sách mở
  'hoa-khoa': <>{f('M46 26C34 14 18 14 4 18V80C18 76 34 76 46 88ZM54 26C66 14 82 14 96 18V80C82 76 66 76 54 88Z')}{x('M14 34Q26 32 36 38M14 48Q26 46 36 52M14 62Q26 60 36 66M86 34Q74 32 64 38M86 48Q74 46 64 52M86 62Q74 60 64 66', 4)}</>,
  // Mặt trời bị che
  'hoa-ky': <>{o(50, 50, 43)}{h(60, 44, 33)}<circle cx="60" cy="44" r="25" fill={ink} opacity=".5" /></>,

  /* ---------- Lục cát, Lộc Mã ---------- */
  // Quý nhân ban ngày, quý nhân ban đêm
  'thien-khoi': <>{bust}{f('M32 32A18 18 0 0 1 68 32Z')}{l('M50 3V7M26 12L29 15M74 12L71 15M15 32H20M80 32H85', 5)}</>,
  'thien-viet': <>{bust}{f('M52 2A18 18 0 1 0 68 26A15 15 0 0 1 52 2Z')}{f(star(82, 14, 10))}</>,
  // Bút lông và cây đàn
  'van-xuong': <>{f('M44 4H56V48H44ZM40 52H60L56 74C54 84 52 88 50 94C48 88 46 84 44 74Z')}{l('M12 92H34M66 92H88', 6)}</>,
  'van-khuc': <>{f('M45 4H55V44H45Z')}{l('M36 12H64M36 24H64', 5)}{o(50, 68, 28)}{h(50, 62, 7)}{x('M38 82H62', 5)}{x('M50 6V54', 2)}</>,
  'ta-phu': aide,
  'huu-bat': flip(aide),
  // Rương của
  'loc-ton': <>{f('M8 44C8 22 18 16 30 16H70C82 16 92 22 92 44ZM8 50H92V88H8Z')}{x('M26 18V86M74 18V86', 4)}{k('M42 42H58V62H42Z')}{o(50, 51, 4)}</>,
  // Đầu ngựa
  'thien-ma': <>{f('M22 94C16 60 24 28 48 18L50 4L62 16C74 20 82 30 90 46C94 54 86 62 78 58L62 52C60 62 74 74 76 94Z')}{h(62, 32, 4.5)}{x('M40 28C28 42 28 62 32 84', 4)}</>,

  /* ---------- Lục sát ---------- */
  // Xoáy hút vào khoảng không; núi nứt đôi
  'dia-khong': l('M50 50C50 44 60 44 60 52C60 64 40 66 36 52C32 34 54 24 68 36C86 52 74 82 48 82C18 82 6 50 22 28C36 8 66 4 84 20', 8),
  'dia-kiep': <>{f('M4 90L38 18L48 34L38 50L52 62L42 90ZM60 40L96 90H54L64 62L50 48Z')}{f('M62 8L74 14L66 24Z')}</>,
  // Đại đao
  'kinh-duong': <>{f('M88 2C98 44 72 72 40 82L28 70C56 58 76 38 88 2Z')}{l('M22 60L46 88', 8)}{l('M30 78L12 94', 11)}</>,
  // Lưới nhện vây bọc
  'da-la': <>{l('M50 4V96M4 50H96M17 17L83 83M83 17L17 83', 4)}{l('M50 34L61 39L66 50L61 61L50 66L39 61L34 50L39 39ZM50 16L74 26L84 50L74 74L50 84L26 74L16 50L26 26Z', 4)}{o(50, 50, 8)}</>,
  // Đuốc cháy; tia sét
  'hoa-tinh': <>{f('M52 2C56 18 78 26 74 44C72 56 62 60 50 60S28 56 26 44C24 32 36 28 38 16C44 20 45 24 45 30C51 22 53 12 52 2Z')}{k('M50 54C40 54 40 44 50 34C60 44 60 54 50 54Z')}{f('M32 64H68L64 74H36ZM40 78H60L55 98H45Z')}</>,
  'linh-tinh': f('M60 2L18 56H44L34 98L82 40H54Z'),

  /* ---------- Đào hoa, hỷ, đài các ---------- */
  'dao-hoa': <>{spin(5, f('M50 48C30 40 30 14 44 8L50 15L56 8C70 14 70 40 50 48Z'))}{h(50, 50, 8)}</>,
  // Tim thêu: duyên dáng, khéo tay
  'hong-loan': <>{f('M50 92C18 68 6 50 8 32C10 12 38 8 50 28C62 8 90 12 92 32C94 50 82 68 50 92Z')}<path d="M50 76C30 60 22 48 23 36C25 24 41 24 50 42C59 24 75 24 77 36C78 48 70 60 50 76Z" fill="none" stroke={cut} strokeWidth="4" strokeDasharray="7 6" /></>,
  // Đèn lồng; trống hội
  'thien-hy': <>{l('M50 2V14M50 80V96M40 82V92M60 82V92', 5)}{f('M36 14H64V22H36ZM36 72H64V80H36Z')}{f('M34 24H66C96 32 96 62 66 70H34C4 62 4 32 34 24Z')}{x('M40 25C28 36 28 58 40 69M60 25C72 36 72 58 60 69', 4)}</>,
  'hy-than': <>{l('M14 6L42 26M86 6L58 26', 7)}{o(12, 6, 6)}{o(88, 6, 6)}{f('M14 42C14 28 86 28 86 42V78C86 94 14 94 14 78Z')}<ellipse cx="50" cy="42" rx="29" ry="8" fill={cut} />{x('M16 62L30 82L44 64L58 84L72 64L84 80', 4)}</>,
  // Ba bậc đài; ngai ngồi
  'tam-thai': <>{f('M36 22H64V42H36ZM20 46H80V66H20ZM4 70H96V92H4Z')}{f(star(50, 10, 10))}</>,
  'bat-toa': f('M24 6C36 14 64 14 76 6V48H24ZM8 38H18V54H82V38H92V72H8ZM14 76H26V94H14ZM74 76H86V94H74Z'),
  // Huy chương; sắc phong
  'thai-phu': <>{f('M22 4H42L54 40L40 46ZM78 4H58L46 40L60 46Z')}{o(50, 66, 28)}{k(star(50, 66, 21))}</>,
  'phong-cao': <>{f('M14 24H86V72H14Z')}{f('M4 16H16V80H4ZM84 16H96V80H84Z')}{x('M26 36H62M26 48H62M26 60H48', 4)}{h(70, 58, 9)}{l('M70 72V92M62 90L70 82L78 90', 5)}</>,
  // Rồng dưới ao; phượng xòe đuôi
  'long-tri': <>{l('M36 74C22 56 42 48 40 30', 13)}<path d="M28 14L44 2L46 14C62 16 72 26 72 35L52 40L32 38Z" fill={ink} />{h(49, 24, 3.5)}{l('M58 74C58 54 84 54 84 74', 11)}{l('M4 82q8 -9 16 0t16 0t16 0t16 0t16 0t12 -2M20 95q8 -8 16 0t16 0t16 0t14 -2', 5)}</>,
  'phuong-cac': <>{f('M50 62C36 40 30 20 34 4C46 12 52 34 50 62ZM50 62C48 34 54 12 66 4C70 20 64 40 50 62ZM50 62C30 54 12 40 8 22C26 24 42 40 50 62ZM50 62C58 40 74 24 92 22C88 40 70 54 50 62Z')}{f('M50 48C64 54 66 72 58 82L66 92H36L42 82C34 72 36 54 50 48Z')}{f('M50 46L58 52L74 56L60 62Z')}{h(53, 57, 3)}{h(36, 16, 3.5)}{h(64, 16, 3.5)}{h(18, 30, 3.5)}{h(82, 30, 3.5)}</>,

  /* ---------- Thiếu Dương, Thiếu Âm, giải, phúc, đức ---------- */
  'thieu-duong': <>{f('M22 66A28 28 0 0 1 78 66Z')}{l('M50 14V26M16 30L24 38M84 30L76 38M4 66H10M90 66H96M14 80H86M30 92H70', 6)}</>,
  'thieu-am': <>{f('M58 6A36 36 0 1 0 90 58A32 32 0 0 1 58 6Z')}{f(star(78, 26, 14))}</>,
  // Khóa mở; chìa khóa; xiềng đứt
  // Tấm khiên có cánh: che chở từ trời, đỡ tai họa
  'thien-giai': <>{both(f('M27 30C20 30 8 26 1 14C-1 28 4 37 11 41C8 42 5 41 3 40C5 51 11 56 18 58C16 59 14 59 12 58C16 67 23 71 31 72Z'))}{shield}{k(star(50, 51, 21))}</>,
  // Cùng tấm khiên, đứng trên đất, trong lòng có núi, hai bên cây lá: che chở từ đất
  'dia-giai': <>{both(f('M20 84C4 80 -1 66 3 50C14 54 21 66 20 84ZM17 54C8 46 8 34 15 25C22 33 23 45 17 54Z'))}{l('M6 93H94', 7)}{shield}{k('M31 63L45 38L53 51L58 44L69 63Z')}</>,
  // Cùng tấm khiên, trong lòng có người, hai bàn tay nâng: che chở từ người đời. Đủ bộ trời, đất, người
  'giai-than': <>{hands}<g transform="translate(9 -7) scale(.82)">{shield}{h(50, 39, 9.5)}{k('M32 68C32 57 40 52 50 52S68 57 68 68Z')}</g></>,
  // Ánh sáng từ mây rọi xuống; ngọc quý
  'an-quang': <>{f('M26 48A16 16 0 0 1 24 16A24 24 0 0 1 68 12A18 18 0 0 1 78 48Z')}{f('M44 56H56L62 97H38ZM28 56H38L26 94L6 88ZM72 56H62L74 94L94 88Z')}</>,
  'thien-quy': <>{f('M28 14H72L94 40L50 92L6 40Z')}{x('M6 40H94M28 14L38 40L50 92L62 40L72 14M38 40L50 14L62 40', 3)}</>,
  // Mũ cánh chuồn; hoa sen
  'thien-quan': <>{f('M34 44C30 14 40 6 50 6S70 14 66 44Z')}{f('M24 74C22 50 36 40 50 40S78 50 76 74Z')}{x('M30 50Q50 32 70 50', 4)}{both(f('M27 66C14 50 4 50 0 56C0 66 12 72 27 72Z'))}{f('M22 78H78V88H22Z')}{h(50, 58, 7)}</>,
  'thien-phuc': <>{f('M50 14C64 30 66 52 50 74C34 52 36 30 50 14ZM22 32C38 38 46 54 46 76C26 74 16 54 22 32ZM78 32C84 54 74 74 54 76C54 54 62 38 78 32ZM4 56C20 54 32 64 40 80C22 86 8 76 4 56ZM96 56C92 76 78 86 60 80C68 64 80 54 96 56Z')}{l('M24 92H76', 5)}</>,
  'long-duc': <>{hands}{o(50, 46, 16)}{f('M50 4C54 14 64 18 62 28C56 24 44 24 38 28C36 18 48 16 50 4Z')}{x('M42 46A8 8 0 0 1 50 38', 4)}</>,
  'nguyet-duc': <>{hands}{f('M54 8A27 27 0 1 0 76 46A23 23 0 0 1 54 8Z')}</>,
  'phuc-duc-sao': <>{hands}{f('M50 62C40 54 30 48 34 38C38 30 48 34 50 40C52 34 62 30 66 38C70 48 60 54 50 62Z')}{l('M50 6V18M30 14L36 24M70 14L64 24', 6)}</>,
  'thien-duc': <>{hands}{f(star(50, 36, 31))}</>,

  /* ---------- Hình, ám, bại ---------- */
  // Cân công lý
  'thien-hinh': <>{f('M46 10H54V84H46ZM28 84H72V92H28ZM14 22H86V29H14Z')}{l('M20 28L6 58H34ZM80 28L66 58H94Z', 4)}{f('M4 58H36A16 16 0 0 1 4 58ZM64 58H96A16 16 0 0 1 64 58Z')}</>,
  // Con mắt mê hoặc
  'thien-rieu': <>{f('M2 54C24 22 76 22 98 54C76 86 24 86 2 54Z')}{h(50, 54, 20)}{f(star(50, 54, 17))}{l('M50 18V8M26 24L20 14M74 24L80 14', 5)}</>,
  // Vòng tròn bỏ trống: có rồi lại không
  'thien-khong': <><path d="M72 14A42 42 0 1 0 91 42" stroke={ink} strokeWidth="12" strokeLinecap="round" fill="none" />{o(86, 22, 5)}</>,
  // Hai giọt lệ; bông hoa héo
  'thien-khoc': <>{l('M8 24Q24 38 40 24M60 24Q76 38 92 24', 8)}{f('M24 44C34 60 38 66 38 74A14 14 0 0 1 10 74C10 66 14 60 24 44ZM76 44C86 60 90 66 90 74A14 14 0 0 1 62 74C62 66 66 60 76 44Z')}</>,
  'thien-hu': <>{l('M44 94C44 60 34 22 58 16C72 13 78 24 78 34', 7)}{f('M78 30C92 34 98 46 94 60L85 52L78 66L71 52L62 60C58 46 64 34 78 30Z')}{leaf(43, 70, 140, 0.9)}{f('M70 78Q80 72 88 82Q78 88 70 78Z')}</>,
  // Bát hương
  'tang-mon': <>{l('M50 54V24M34 54L30 30M66 54L70 30', 5)}{o(50, 20, 5)}{o(29, 25, 5)}{o(71, 25, 5)}{f('M10 54H90V64H84C82 78 74 86 66 88V96H34V88C26 86 18 78 16 64H10Z')}{x('M34 72H66', 4)}</>,
  // Đầu hổ
  'bach-ho': <>{f('M10 10C22 6 32 12 36 18Q50 14 64 18C68 12 78 6 90 10C94 24 90 32 86 36C92 66 74 94 50 94S8 66 14 36C10 32 6 24 10 10Z')}{x('M38 26H62M40 34H60M50 26V42M16 56L28 58M18 68L30 66M84 56L72 58M82 68L70 66', 4)}{h(34, 48, 5)}{h(66, 48, 5)}{k('M42 62H58L50 71Z')}{x('M50 70V76M40 80Q46 82 50 76Q54 82 60 80', 3.5)}</>,
  // Túi tiền thủng; đồng tiền mẻ
  'dai-hao': <>{f('M32 6H68L60 22H40ZM38 26H62C84 38 92 52 88 66H66L58 58L48 68L38 60L30 66H12C8 52 16 38 38 26Z')}{coin(28, 84, 11)}{coin(54, 86, 11)}{coin(78, 82, 11)}</>,
  'tieu-hao': <>{coin(46, 54, 38)}{h(78, 22, 23)}{h(66, 14, 8)}{h(88, 42, 9)}{o(80, 18, 6)}{o(92, 32, 3.5)}{o(68, 8, 3)}</>,
  // Người lẻ; chim lẻ
  'co-than': <>{o(50, 48, 9)}{f('M36 88C36 68 40 60 50 60S64 68 64 88Z')}{l('M6 90H94', 6)}{l('M14 58A38 38 0 0 1 86 58', 4)}</>,
  'qua-tu': <>{f('M24 58C24 36 38 24 54 26C58 16 74 16 78 28L90 34L78 40C78 58 62 68 44 66L14 82Z')}{h(68, 30, 3.5)}{x('M38 50Q50 54 58 44', 4)}{l('M4 88C30 78 60 92 96 78M52 66L50 82M74 84L82 70', 6)}</>,
  // Dòng nước xiết
  'luu-ha': l('M4 24C20 4 34 4 50 24S80 44 96 24M4 50C20 30 34 30 50 50S80 70 96 50M4 76C20 56 34 56 50 76S80 96 96 76', 9),

  /* ---------- Vòng Thái Tuế ---------- */
  // Vòng một năm 12 tháng
  'thai-tue': <>{spin(12, l('M50 6V15', 7))}{o(50, 50, 28)}{k(star(50, 50, 21))}</>,
  // Đơn từ, luật lệ
  'quan-phu-tt': <>{f('M16 4H64L84 24V96H16Z')}{k('M62 8V26H80Z')}{x('M28 40H70M28 54H70M28 68H50', 5)}{h(66, 78, 9)}</>,
  // Lá bùa
  'tu-phu': <>{f('M26 4H74V84L66 96L58 86L50 96L42 86L34 96L26 84Z')}{h(50, 20, 7)}{x('M36 34H64L38 46H64L38 58H64M50 58V76', 4)}</>,
  // Chiếc răng
  'tue-pha': <>{f('M50 16C62 6 90 4 90 34C90 54 80 62 76 82C74 96 64 98 62 82C60 68 56 62 50 62S40 68 38 82C36 98 26 96 24 82C20 62 10 54 10 34C10 4 38 6 50 16Z')}{x('M24 34C24 24 30 20 38 22', 5)}</>,
  // Nói nhiều
  'dieu-khach': <>{f('M4 8H70V54H34L18 70V54H4Z')}{f('M76 32H96V78H84V92L68 78H40V62H76Z')}{x('M16 24H58M16 38H44', 5)}</>,
  // Mũi tên thẳng
  'truc-phu': <>{f('M50 2L74 34H58V70H42V34H26Z')}{f('M42 74H58V80L72 74V86L50 98L28 86V74L42 80Z')}</>,

  /* ---------- Vòng Tràng Sinh: một cái cây đi hết vòng đời ---------- */
  'trang-sinh': <>{soil}{l('M50 88V48', 7)}{leaf(50, 54, -38, 1.1)}{leaf(50, 54, 218, 1.1)}</>,
  'moc-duc': <>{soil}{l('M50 88V44', 6)}{leaf(50, 72, -25, 0.8)}{leaf(50, 72, 205, 0.8)}{leaf(50, 52, -40, 0.8)}{leaf(50, 52, 220, 0.8)}{f('M50 4C56 14 58 18 58 22A8 8 0 0 1 42 22C42 18 44 14 50 4ZM18 16C24 26 26 30 26 34A8 8 0 0 1 10 34C10 30 12 26 18 16ZM82 16C88 26 90 30 90 34A8 8 0 0 1 74 34C74 30 76 26 82 16Z')}</>,
  'quan-doi': <>{soil}{l('M50 88V40', 7)}{f('M50 6C68 20 68 38 50 48C32 38 32 20 50 6Z')}{x('M50 20V46', 3)}{leaf(50, 74, -30)}{leaf(50, 74, 210)}{l('M38 58H62', 6)}</>,
  'lam-quan': <>{soil}{f('M45 54H55V90H45Z')}{f('M50 4L76 36H64L84 64H16L36 36H24Z')}</>,
  'de-vuong': <>{soil}{f('M42 58H58L64 90H36Z')}{o(50, 26, 22)}{o(26, 42, 20)}{o(74, 42, 20)}{o(50, 50, 18)}{[[50, 18], [30, 36], [70, 36], [50, 42], [20, 50], [80, 50]].map(([a, b]) => <circle key={a + b * 100} cx={a} cy={b} r="4.500" fill={cut} />)}</>,
  'suy': <>{soil}{bare}{o(36, 26, 15)}{o(54, 18, 14)}{leaf(84, 42, 110, 0.6)}{leaf(18, 54, 60, 0.6)}{leaf(68, 70, 40, 0.6)}{leaf(16, 80, -20, 0.6)}</>,
  'benh': <>{soil}{l('M36 88C36 60 44 40 74 34M44 58L26 44M56 44L50 24', 7)}{leaf(74, 34, 70, 0.85)}{leaf(26, 44, 130, 0.7)}{l('M70 88V44', 4)}</>,
  'tu-sao': <>{soil}{bare}</>,
  'mo': <>{f('M4 92C10 62 30 50 50 50S90 62 96 92Z')}{f('M32 60V24C32 14 40 14 42 8H58C60 14 68 14 68 24V60Z')}{x('M42 24H58M42 34H58M42 44H58', 4.5)}{x('M20 80Q50 62 80 80', 4)}</>,
  'tuyet': <>{soil}{f('M28 58H72L80 90H20Z')}<ellipse cx="50" cy="56" rx="23" ry="9" fill={ink} /><ellipse cx="50" cy="56" rx="15" ry="5" fill="none" stroke={cut} strokeWidth="3" />{l('M20 14L42 34M80 14L58 34', 6)}</>,
  'thai': <>{l('M6 34H94', 7)}{f('M50 46C70 54 72 82 50 94C28 82 30 54 50 46Z')}{x('M50 60C58 66 56 76 48 78', 4)}{l('M16 52H22M80 56H86M22 74H28M76 78H82', 5)}</>,
  'duong': <>{l('M6 52H94', 7)}{f('M50 58C64 64 64 80 50 88C36 80 36 64 50 58Z')}{l('M50 58C50 44 44 36 50 24', 6)}{leaf(50, 28, -30, 0.8)}{l('M50 86V97M40 82L32 92M60 82L68 92', 4)}{f('M20 6C26 16 28 20 28 24A8 8 0 0 1 12 24C12 20 14 16 20 6Z')}</>,

  /* ---------- Vòng Bác Sĩ ---------- */
  // Chồng sách
  'bac-si': <>{f('M14 8H80V28H14ZM22 34H90V56H22ZM8 62H82V92H8Z')}{x('M24 14V22M34 34V56M20 72H82M20 82H82', 4)}</>,
  // Lực sĩ giơ tay
  'luc-si': <>{o(50, 26, 13)}{l('M34 52L14 44L18 16M66 52L86 44L82 16', 13)}{f('M28 44H72L62 72V94H38V72Z')}{x('M38 78H62', 5)}</>,
  // Rồng gặp mây
  'thanh-long': <>{l('M66 26C30 14 14 40 38 52C64 62 70 78 40 88C28 92 18 88 12 80', 12)}{f('M58 12L72 2L74 14C88 16 96 26 96 34L78 38L60 36Z')}{h(76, 23, 3.5)}{l('M70 54H90M76 66H94', 6)}{l('M8 20H22M4 32H16', 6)}</>,
  // Mũ trụ
  'tuong-quan': <>{l('M50 2V16', 7)}{f('M50 12C76 14 84 36 84 58H16C16 36 24 14 50 12Z')}{f('M10 58H90L96 72H4ZM12 76H34V96C22 94 14 88 12 76ZM88 76H66V96C78 94 86 88 88 76Z')}{k('M50 26L60 42L50 54L40 42Z')}</>,
  // Quạt giấy
  'tau-thu': <>{f('M50 90L2 42C28 10 72 10 98 42Z')}{x('M50 88L20 28M50 88L38 20M50 88L62 20M50 88L80 28', 3)}{k('M50 66L36 72A20 20 0 0 1 64 72Z')}{l('M50 92V84', 9)}</>,
  // Gió bay
  'phi-liem': l('M6 30H58A12 12 0 1 0 46 18M6 50H80A13 13 0 1 1 67 63M6 70H46A11 11 0 1 1 35 81', 8),
  // Siêu thuốc
  'benh-phu': <>{l('M36 6Q30 14 36 22M52 4Q46 13 52 22', 5)}{f('M30 28H60V36H30Z')}{f('M22 40H68C76 46 80 52 80 60C80 80 66 92 45 92S10 80 10 60C10 52 14 46 22 40Z')}{l('M78 54L96 42', 10)}{x('M45 52V76M33 64H57', 6)}</>,
  // Mắt rình trong bụi
  'phuc-binh': <>{f('M4 92C0 74 6 66 14 62C10 44 24 34 34 38C38 18 62 18 66 38C76 34 90 44 86 62C94 66 100 74 96 92Z')}{k('M22 62L46 70C42 80 26 78 22 62ZM78 62L54 70C58 80 74 78 78 62Z')}{o(37, 70, 3.5)}{o(63, 70, 3.5)}</>,
  // Búa công đường
  'quan-phu-bs': <><g transform="rotate(-38 46 40)">{f('M22 22H70V56H22ZM14 18H24V60H14ZM68 18H78V60H68ZM40 56H52V108H40Z')}</g>{f('M4 84H50V96H4Z')}</>,

  /* ---------- Phụ tinh nhỏ ---------- */
  // Bắc Đẩu
  'dau-quan': <>{l('M8 20L30 26L46 40L60 54L56 80L88 86L94 56L60 54', 3.5)}{[[8, 20], [30, 26], [46, 40], [60, 54], [56, 80], [88, 86], [94, 56]].map(([a, b]) => <circle key={a} cx={a} cy={b} r={a === 8 ? 8 : 6.5} fill={ink} />)}</>,
  // Lưới trời chụp xuống, lưới đất giăng lên
  'thien-la': <>{l('M6 78A44 62 0 0 1 94 78M28 78C28 46 36 26 50 16C64 26 72 46 72 78M50 16V78M12 52H88M24 32H76M6 78H94', 4.5)}{o(50, 12, 7)}{[6, 28, 50, 72, 94].map((a) => <circle key={a} cx={a} cy="84" r="6" fill={ink} />)}</>,
  'dia-vong': <>{l('M6 22A44 62 0 0 0 94 22M28 22C28 54 36 74 50 84C64 74 72 54 72 22M50 84V22M12 48H88M24 68H76M6 22H94', 4.5)}{both(l('M6 22V6', 6))}{o(50, 88, 7)}</>,
  // Thẻ bài
  'duong-phu': <>{l('M50 2V14', 5)}{f('M34 12H66L78 26V72H22V26Z')}{h(50, 24, 5)}{x('M36 40H64M36 50H64M50 40V62', 4)}{l('M50 74V80M42 80V96M50 80V96M58 80V96', 4)}</>,
  // Lọng che
  'hoa-cai': <>{f('M6 38C16 6 84 6 94 38Z')}{l('M50 6V96', 6)}{l('M12 40V54M31 40V50M69 40V50M88 40V54', 6)}{x('M36 14Q28 24 28 37M64 14Q72 24 72 37', 3)}</>,
  // Dao găm
  'kiep-sat': <><g transform="rotate(45 50 50)">{f('M50 -8L60 10V56H40V10ZM26 58H74V67H26ZM44 69H56V94H44Z')}{o(50, 98, 8)}{x('M50 8V50', 3)}</g></>,
  // Sách và sao
  'ln-van-tinh': <>{f('M16 14C16 6 22 4 28 4H86V80H28C22 80 22 88 28 88H86V96H28C20 96 16 92 16 84Z')}{k(star(54, 42, 24))}</>,
  // Bình vỡ
  'pha-toai': <>{f('M34 8H66V20C88 32 92 52 84 70C78 84 66 92 50 92S22 84 16 70C8 52 12 32 34 20Z')}{x('M58 8L46 30L60 46L42 62L54 92M60 46L86 40M42 62L18 58', 5)}</>,
  // Ấn vua
  'quoc-an': <>{f('M38 8H62V26H70V44H30V26H38ZM16 50H84V90H16Z')}{x('M30 60H70M34 70H66M30 80H70M50 60V80', 4.5)}</>,
  // Chuông báo; tim rạn
  'thien-su': <>{f('M42 14A8 8 0 1 1 58 14C76 20 78 38 78 54C78 66 84 70 90 78H10C16 70 22 66 22 54C22 38 24 20 42 14Z')}{f('M38 82H62A12 12 0 0 1 38 82Z')}{x('M36 54C36 40 38 34 44 30', 4)}</>,
  'thien-thuong': <>{f('M50 92C18 68 6 50 8 32C10 12 38 8 50 28C62 8 90 12 92 32C94 50 82 68 50 92Z')}{x('M50 24L40 42L58 54L44 70L50 94', 7)}</>,
  // Nửa sáng nửa tối
  'thien-tai': <><circle cx="50" cy="50" r="42" fill="none" stroke={ink} strokeWidth="5" />{f('M50 8A21 21 0 0 1 50 50A21 21 0 0 0 50 92A42 42 0 0 1 50 8Z')}{h(50, 29, 6)}{o(50, 71, 6)}</>,
  // Rùa thọ
  'thien-tho': <>{f('M14 64C14 34 32 20 48 20S80 34 80 64Z')}{f('M78 62C76 48 82 38 90 40C100 44 98 60 88 68L78 72Z')}{f('M8 68H82V76H8ZM18 78H34V90H18ZM58 78H74V90H58Z')}{x('M47 22V36M34 48L47 36L60 48V63M34 48V63M34 48L20 46M60 48L74 46', 4)}{h(90, 49, 2.5)}</>,
  // Bát cơm; cối thuốc
  'thien-tru': <>{l('M62 40L82 4M72 42L94 10', 5)}{f('M16 46C16 24 32 16 46 18C62 20 72 30 72 46ZM6 50H94C94 72 80 84 68 86V94H32V86C20 84 6 72 6 50Z')}{x('M26 64Q50 74 74 64', 4)}</>,
  'thien-y': <>{f('M58 44L78 4L92 10L74 46Z')}{f('M8 44H92V54H86C86 72 76 80 66 82V86H76V95H24V86H34V82C24 80 14 72 14 54H8Z')}{x('M50 58V76M41 67H59', 5)}{leaf(40, 40, 215, 0.9)}{leaf(40, 40, 262, 0.8)}</>,
}

export const PhuSign = ({ id }: { id: string }) => ART[id]
