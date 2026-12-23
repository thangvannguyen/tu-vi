/* Đọc các tệp nghĩa sao ở từng cung. Mỗi dòng bắt đầu bằng một ký hiệu:
   ## nhóm sao     # sao @trang      + tốt | nghĩa     ~ vừa | nghĩa     - xấu | nghĩa
   ! lưu ý         " câu phú | lời giải */
import { cungCung } from '@/domain/an-sao'
import { CHI } from '@/domain/dia-chi'

export type SaoTone = '+' | '~' | '-'
export interface SaoRow {
  tone: SaoTone; cond: string; text: string
  /* các Chi được nhắc trong điều kiện, để tô trên lá số nhỏ */
  chi: number[]
  /* điều kiện chỉ gồm vị trí (hoặc một chính tinh đi cùng): dùng để tô sẵn cả lá số */
  base: 0 | 1 | 2
}
export interface SaoEntry { name: string; stars: string[]; page: number; rows: SaoRow[]; notes: string[]; phu: [phu: string, nghia: string][]
  /* trường hợp đi cùng chính tinh khác mà sách viết ở mục của sao kia */
  cheo: (SaoRow & { star: string })[]
}
export interface SaoNhom { title: string; entries: SaoEntry[] }

const CHI_RE = new RegExp(`(?<![\\p{L}])(${CHI.join('|')})(?![\\p{L}])`, 'gu')
const split = (s: string) => { const i = s.indexOf(' | '); return [s.slice(0, i), s.slice(i + 3)] as [string, string] }

function rowOf(tone: SaoTone, line: string, stars: string[]): SaoRow {
  const [cond, text] = split(line), one = stars.length === 1 ? stars[0] : ''
  const named = [...cond.matchAll(CHI_RE)].map((m) => CHI.indexOf(m[1]))
  const mate = cond.match(/^Cùng (\p{Lu}\p{L}+ \p{Lu}\p{L}+)(?= ở |$)/u)?.[1]
  const together = mate ? cungCung(one, mate) : []
  const chi = named.length ? named : together
  const onlyChi = named.length > 0 && cond.replace(CHI_RE, '').trim() === ''
  return { tone, cond, text, chi, base: onlyChi ? 1 : together.length && /^Cùng [^,]+$/.test(cond) ? 2 : 0 }
}

export function parseSao(raw: string): SaoNhom[] {
  const nhom: SaoNhom[] = []
  let entry: SaoEntry | undefined
  for (const line of raw.trim().split('\n')) {
    const body = line.replace(/^\S+ /, '')
    if (line.startsWith('## ')) nhom.push({ title: body, entries: [] })
    else if (line.startsWith('# ')) {
      const [name, page] = body.split(' @')
      entry = { name, stars: name.split(', '), page: Number(page), rows: [], notes: [], phu: [], cheo: [] }
      nhom[nhom.length - 1].entries.push(entry)
    } else if (!entry) continue
    else if (line[0] === '!') entry.notes.push(body)
    else if (line[0] === '"') entry.phu.push(split(body))
    else entry.rows.push(rowOf(line[0] as SaoTone, body, entry.stars))
  }
  // Sách chỉ viết mỗi cặp chính tinh một lần: nối sang mục của sao còn lại
  const all = nhom.flatMap((n) => n.entries).filter((e) => e.stars.length === 1)
  for (const a of all) for (const r of a.rows) {
    const mate = r.base === 2 && r.cond.startsWith('Cùng ') && all.find((b) => r.cond.slice(5).startsWith(b.name))
    if (mate) mate.cheo.push({ ...r, star: a.name, cond: r.cond.replace(mate.name, a.name) })
  }
  return nhom
}
