/* Tên gọi, màu và họ hàng của sao: thuộc bộ nào, vòng nào, đi cùng sao nào */
import { PHU, RINGS, STARS, CHINH, chinhTinh, type Star } from '@/data/stars'
import type { HanhId } from '@/domain/ngu-hanh'

/** Màu lá bài theo ngũ hành: nền, mực. glow: chấm sao trên nền trời đêm */
export const LOOK: Record<HanhId, [bg: string, ink: string]> = { kim: ['#d8d2de', '#2b0a24'], thuy: ['#1f5699', '#fff3d0'], moc: ['#23734a', '#fff3d0'], hoa: ['#c9371f', '#fff3d0'], tho: ['#ffc928', '#2b0a24'] }
const NO_HANH: [string, string] = ['#5d3154', '#fff3d0']
export const lookOf = (s: Star) => (s.hanh ? LOOK[s.hanh] : NO_HANH)
const GLOW: Record<HanhId, string> = { kim: '#e4dfea', thuy: '#6aa9f4', moc: '#4fc98a', hoa: '#ff7355', tho: '#ffc928' }
export const glowOf = (s: Star) => (s.hanh ? GLOW[s.hanh] : '#d676b4')

/** Tên không kèm phần trong ngoặc, và phần trong ngoặc */
export const shortName = (s: Star) => s.name.replace(/ \(.*\)/, '')
export const altName = (s: Star) => s.name.match(/\((.*)\)/)?.[1]
export const kindOf = (s: Star) => s.group.split(' · ')[0]

/* So tên có dấu: Quan Phù (Thái Tuế) khác Quan Phủ (Bác Sĩ) */
const inRing = (name: string) => (name === 'Trường Sinh' ? 'Tràng Sinh' : name)
export function ringOf(s: Star) {
  if (s.cat === 'chinh') return null
  const name = shortName(s)
  for (const ring of Object.values(RINGS)) {
    const at = ring.stars.findIndex((x) => inRing(x) === name)
    if (at >= 0) return { ring, at }
  }
  return null
}
export const ringStar = (name: string) => PHU.find((s) => shortName(s) === inRing(name))

const SETS = ['Tứ Hóa', 'Lục cát', 'Lục sát', 'Tứ Đức']
export const setOf = (s: Star) => SETS.find((x) => s.group.split(' · ').includes(x))

/** Các sao cùng bộ, gồm cả chính nó */
export function kinOf(s: Star): { label: string; stars: Star[] } {
  const chinh = chinhTinh(s.id)
  if (chinh) return { label: `Bộ ${chinh.bo}`, stars: CHINH.filter((x) => x.bo === chinh.bo) }
  if (s.cat === 'tt') return { label: 'Tuần và Triệt', stars: STARS.filter((x) => x.cat === 'tt') }
  const set = setOf(s)
  if (set) return { label: `Bộ ${set}`, stars: PHU.filter((x) => setOf(x) === set) }
  const r = ringOf(s)
  if (r) return { label: r.ring.name, stars: r.ring.stars.flatMap((x) => ringStar(x) ?? []) }
  return { label: `Nhóm ${kindOf(s)}`, stars: PHU.filter((x) => kindOf(x) === kindOf(s)) }
}
