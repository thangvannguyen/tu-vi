/* Ngũ hành: tên, màu, tương sinh, tương khắc và năm quan hệ */
export type HanhId = 'kim' | 'thuy' | 'moc' | 'hoa' | 'tho'
export interface Hanh { name: string; color: string; nature: string }

export const HANH: Record<HanhId, Hanh> = {
  kim: { name: 'Kim', color: 'var(--kim)', nature: 'Kim loại, cũng mang nghĩa "khí"' },
  thuy: { name: 'Thủy', color: 'var(--thuy)', nature: 'Nước' },
  moc: { name: 'Mộc', color: 'var(--moc)', nature: 'Cây cối' },
  hoa: { name: 'Hỏa', color: 'var(--hoa)', nature: 'Lửa' },
  tho: { name: 'Thổ', color: 'var(--tho)', nature: 'Đất' },
}
export const hanhName = (h: HanhId) => HANH[h].name
export const hanhColor = (h?: HanhId | '') => (h ? HANH[h].color : 'var(--muted-foreground)')

/* Thứ tự học thuộc theo sách: hành trước sinh hành sau */
export const HANH_ORDER: HanhId[] = ['kim', 'thuy', 'moc', 'hoa', 'tho']
/* A sinh SINH[A], A khắc KHAC[A] */
export const SINH: Record<HanhId, HanhId> = { kim: 'thuy', thuy: 'moc', moc: 'hoa', hoa: 'tho', tho: 'kim' }
export const KHAC: Record<HanhId, HanhId> = { kim: 'moc', moc: 'tho', tho: 'thuy', thuy: 'hoa', hoa: 'kim' }
export const sinhBoi = (h: HanhId) => HANH_ORDER.find((x) => SINH[x] === h)!
export const khacBoi = (h: HanhId) => HANH_ORDER.find((x) => KHAC[x] === h)!

export type RelationId = 'sinhnhap' | 'hoa' | 'sinhxuat' | 'khacxuat' | 'khacnhap'

/** Quan hệ khi "ta" (me) gặp hành khác (other), theo góc nhìn của ta */
export function relation(me: HanhId, other: HanhId): RelationId {
  if (me === other) return 'hoa'
  if (SINH[other] === me) return 'sinhnhap'
  if (SINH[me] === other) return 'sinhxuat'
  if (KHAC[me] === other) return 'khacxuat'
  return 'khacnhap'
}

export type Rank = 1 | 2 | 3 | 4 | 5
export const RELATION_ORDER: RelationId[] = ['sinhnhap', 'hoa', 'sinhxuat', 'khacxuat', 'khacnhap']
export const REL: Record<RelationId, { name: string; rank: Rank; label: string; desc: string }> = {
  sinhnhap: { name: 'Sinh nhập', rank: 1, label: 'Tốt nhất', desc: 'Được sinh ra, như con được mẹ nuôi nấng — có lợi, khỏe thân.' },
  hoa: { name: 'Tương hòa', rank: 2, label: 'Tốt nhì', desc: 'Cùng hành với mình — hòa hợp, thuận lợi.' },
  sinhxuat: { name: 'Sinh xuất', rank: 3, label: 'Hơi xấu', desc: 'Mình sinh ra cái khác — như cha mẹ lo cho con: làm nhiều hưởng ít.' },
  khacxuat: { name: 'Khắc xuất', rank: 4, label: 'Xấu nhì', desc: 'Mình khắc cái khác — không vừa ý, bực bội, không thoải mái.' },
  khacnhap: { name: 'Khắc nhập', rank: 5, label: 'Xấu nhất', desc: 'Bị khắc — như bị trói tay trói chân, bị chèn ép, cùng đường.' },
}
