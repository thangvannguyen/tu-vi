/* Gom mọi điều hai cuốn sách nói về một sao ở từng cung và khi vào hạn */
import { hasBody, SAO_NHAP_MON, type SaoNhapMon } from '@/data/sao-nhap-mon'
import { CUNG_IDS, SAO_O_CUNG, saoTai, type SaoRow, type SaoTone } from '@/data/sao-o-cung'
import { saoName, saoNhac } from '@/data/sao-goi-tat'
import type { Star } from '@/data/stars'
import { CUNG } from '@/domain/la-so'

/** from: các sao đứng tên mục, khi điều này viết ở mục của sao khác */
export interface Case { tone: SaoTone; cond: string; text: string; chi: number[]; base: SaoRow['base']; from?: string[] }
export interface Palace { name: string; mean: string; lead: string[]; cases: Case[]; mate: Case[]; phu: [phu: string, nghia: string][]; notes: string[] }

const PALACES = [...CUNG.map(({ name, mean }) => ({ name, mean })), { name: 'Hạn', mean: 'Khi đại hạn, tiểu hạn đi vào cung có sao này. Sao trong cung chỉ là phần Nhân Hòa, khoảng 30%; Thiên Thời chiếm 60%, Địa Lợi 10%.' }]
const RING = 'Vòng Tràng Sinh'
/* “Ở cung Tài”, “Vào hạn” chỉ nhắc lại tên cung: bỏ */
const bare = (cond: string) => (/^(Ở|Vào) (cung )?(\p{L}+ ?){1,2}$/u.test(cond) && !/gặp|cùng/i.test(cond) && !/^Ở (Tý|Sửu|Dần|Mão|Thìn|Tỵ|Ngọ|Mùi|Thân|Dậu|Tuất|Hợi|Tứ)/.test(cond) ? '' : cond)
const uniq = (list: Case[]) => list.filter((c, i) => list.findIndex((x) => x.text === c.text && x.cond === c.cond) === i)
const words = (t: string) => new Set(t.toLowerCase().match(/[\p{L}\d]+/gu))
const within = (a: Set<string>, b: Set<string>) => [...a].filter((w) => b.has(w)).length / a.size
/* Hai cuốn sách hay nói cùng một ý. Ý ngắn đã nằm trọn trong ý dài, cùng điều kiện, thì chỉ giữ ý dài */
const merge = (list: Case[]) => list.filter((c, i) => !list.some((x, j) => {
  if (i === j || x.tone !== c.tone || c.cond !== x.cond) return false
  const a = words(c.text), b = words(x.text)
  return within(a, b) >= 0.85 && ![...a].some((w) => /\d/.test(w) && !b.has(w)) && (a.size < b.size || (a.size === b.size && j < i))
}))
/* Điều kiện chung đứng trước, trường hợp riêng đứng sau */
const COMMON = /^(|Sáng|Hãm|Đắc|Bình hòa|Mọi trường hợp|Nhiều (sao|cát|sát|hung).{0,12}|Đắc địa.{0,10})$/
const sorted = (list: Case[]) => [...list.filter((c) => COMMON.test(c.cond)), ...list.filter((c) => !COMMON.test(c.cond))]
export const casesOf = (rows: { tone: SaoTone; cond: string; text: string }[]) => rows.map((r): Case => ({ ...r, chi: [], base: 0 }))

export interface Point { tone: SaoTone; cond: string; text: string; from?: string[] }
const brief = (c: Case): Point => {
  // Lấy từng vế cho tới khi đủ một câu có nghĩa
  let text = ''
  for (const part of c.text.split(/(?<=[.;])\s/)) if (text.length < 45) text += (text && ' ') + part
  return { tone: c.tone, cond: c.cond, text: text.replace(/[.;]$/, ''), from: c.from }
}
const GENERAL = 40
const cost = (c: Case) => (COMMON.test(c.cond) ? 0 : /^(Sáng|Đắc|Hãm|Bình hòa|Nhiều)/.test(c.cond) ? 12 + c.cond.length / 4 : GENERAL + c.cond.length) + Math.max(0, 30 - c.text.length) * 0.9 + (/^(Như|Cũng|Giống) /.test(c.text) ? 200 : 0)
/** Các ý chính của một cung, nhiều nhất 4: mỗi mặt tốt, xấu một ý, rồi thêm ý chung còn lại. Ưu tiên điều kiện chung, bỏ ý na ná nhau */
export function points(p: Palace): Point[] {
  const pool = [...(p.cases.length ? p.cases : p.mate)].sort((a, b) => cost(a) - cost(b)), out: Case[] = []
  const add = (c?: Case) => { if (c && !out.includes(c) && !out.some((x) => x.tone === c.tone && within(words(c.text), words(x.text)) > (c.cond === x.cond ? 0.25 : 0.5))) out.push(c) }
  for (const t of ['+', '-'] as SaoTone[]) add(pool.find((c) => c.tone === t))
  for (const c of pool) if (out.length < 3 || (out.length < 4 && cost(c) < GENERAL)) add(c)
  const order = { '+': 0, '-': 1, '~': 2 }
  return out.sort((a, b) => order[a.tone] - order[b.tone]).map(brief)
}
/** Nghiêng về tốt (1), xấu (-1) hay lẫn lộn (0), theo số điều sách nêu. Không có gì thì undefined */
export function lean(p: Palace) {
  const n = (t: SaoTone) => p.cases.filter((c) => c.tone === t).length, a = n('+'), b = n('-'), all = p.cases.length
  return all ? (a - b > all * 0.25 ? 1 : b - a > all * 0.25 ? -1 : 0) : undefined
}

/* “không gặp Tuần Triệt” không phải là gặp */
const denies = (cond: string) => /(?<!\p{L})(không|thiếu|tránh|chẳng)(?!\p{L})/u.test(cond)

export function palacesOf(star: Star, nm?: SaoNhapMon): Palace[] {
  const me = saoName(star.name)
  return PALACES.map((p) => {
    const id = CUNG_IDS.find((c) => SAO_O_CUNG[c].name.startsWith(p.name)), here = (m: { title: string }) => m.title.split(', ').includes(p.name)
    const muc = nm?.muc.filter((m) => m.cung && here(m) && hasBody(m)) ?? [], entries = id ? saoTai(star.name, id) : []
    const cases = [
      ...muc.flatMap((m) => m.rows.map((r): Case => ({ ...r, cond: bare(r.cond), chi: [], base: 0 }))),
      ...entries.flatMap((e) => {
        // Mục gộp cả bộ (Tứ Hóa, vòng Tràng Sinh): bỏ dòng chỉ nói về sao khác trong bộ
        const group = !e.stars.includes(me), ring = e.name === RING
        const rows = [...e.rows, ...e.cheo].filter((r) => { const said = saoNhac(r.cond, ring); return !group || !(ring || e.name === 'Tứ Hóa') || !said.size || said.has(me) })
        return rows.map((r): Case => ({ tone: r.tone, cond: bare(r.cond), text: r.text, chi: r.chi, base: r.base }))
      }),
    ]
    const mate: Case[] = [], own = new Set(cases.map((c) => c.text))
    const look = (from: string[], rows: { tone: SaoTone; cond: string; text: string }[]) => {
      if (from.includes(me)) return
      for (const r of rows) if (!own.has(r.text) && !denies(r.cond) && saoNhac(r.cond).has(me)) mate.push({ tone: r.tone, cond: r.cond, text: r.text, chi: [], base: 0, from })
    }
    for (const s of SAO_NHAP_MON) if (s !== nm) for (const m of s.muc) if (m.cung && here(m)) look(s.stars, m.rows)
    if (id) for (const n of SAO_O_CUNG[id].nhom) for (const e of n.entries) if (!entries.includes(e)) look(e.stars, e.rows)
    return {
      ...p, cases: sorted(merge(uniq(cases))), mate: uniq(mate), lead: muc.flatMap((m) => m.ps), notes: [...muc, ...entries].flatMap((m) => m.notes), phu: [...muc, ...entries].flatMap((m) => m.phu),
    }
  })
}
export const isEmpty = (p: Palace) => p.cases.length + p.mate.length + p.lead.length + p.phu.length + p.notes.length === 0
