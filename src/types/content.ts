/* Kiểu dữ liệu của nội dung: khối bài học, bài, phần, khóa học, thuật ngữ */
import type { IconName } from '@/components/icons'
import type { CungId } from '@/data/sao-o-cung'
import type { HanhId } from '@/domain/ngu-hanh'

export type NoteTone = 'info' | 'tip' | 'warn' | 'key' | 'quote' | 'heart'
export type CardTone = 'gold' | 'jade' | 'red' | 'blue'
export type BarTone = CardTone | 'muted'
export type RingId = 'thaiTue' | 'truongSinh' | 'bacSi'

/* Tùy chọn của từng sơ đồ (o). Sơ đồ không có tùy chọn: object */
type None = Record<never, never>
export type SplitPart = [title: string, desc: string, icon: IconName, percent: number]
export interface FigureOptions {
  /* minh họa */
  bars: { rows: [label: string, value: number, tone: BarTone, text?: string][]; max: number }
  boardChi: None
  brightScale: None
  causeCycle: None
  cellAnatomy: None
  count518: None
  cungGrid: { text?: string[] }
  dongFlow: None
  donut: { center: string; center2: string }
  doors: None
  inputs5: None
  ladder5: None
  lifeline: { start: number; dir: 1 | -1 }
  orgChart: None
  relLadder: { desc?: string[] }
  split: { a?: SplitPart; b?: SplitPart }
  starCards: None
  triThuanChe: None
  vanLayers: None
  /* tương tác */
  batQuai: None
  chiWheel: { mode?: 'hanh' | 'amduong' | 'tamhop' | 'xung' | 'nhihop' | 'tudia' }
  lake: None
  linhHon: None
  nguHanh: None
  /* bản đồ 14 chính tinh × 12 Chi của một cung */
  saoMap: { cung: CungId }
  ring: { ring?: RingId; start?: number }
  /* công cụ */
  /* gio: 0 = Tý … 11 = Hợi; fixed: chỉ xem; sel: Chi của cung mở sẵn */
  anSao: { year?: number; month?: number; day?: number; gio?: number; sex?: 'nam' | 'nu'; fixed?: boolean; sel?: number }
  auNhi: { menh?: number }
  brightLookup: { star?: string }
  canChi: { year?: number }
  cucMenh: None
  cungPlacer: { menh?: number; gio?: number }
  daiVan: { year?: number; menh?: number }
  doiGio: None
  gioClock: { hour?: number; minute?: number }
  lnDaiHan: { dh?: number; start?: number; dir?: 1 | -1; age?: number }
  palaceScore: None
  phamGio: None
  relation: { a?: HanhId; b?: HanhId; labelA?: string; labelB?: string }
  saoLuu: None
  /* cung: mở sẵn; fixed: ẩn ô chọn sao (dùng ở trang của sao) */
  saoOCung: { star?: string; cung?: CungId; fixed?: boolean }
  /* 8 thức: gieo hạt giống vào kho */
  tamThuc: None
  tamPhuong: { start?: number; menh?: number }
  tieuHan: None
}
export type FigureName = keyof FigureOptions

type Text = string | string[]
export type FigureBlock = { [K in FigureName]: { t: 'fig'; d: K; o?: FigureOptions[K]; title?: string; cap?: string; wide?: boolean } }[FigureName]

export type Block =
  | { t: 'p' | 'lead' | 'h3'; x: string }
  | { t: 'h'; x: string; i?: IconName }
  | { t: 'ul' | 'ol'; items: string[] }
  | { t: 'note'; tone?: NoteTone; i?: IconName; title?: string; x?: Text; items?: string[] }
  | { t: 'quote'; x: Text; by?: string }
  | { t: 'example'; i?: IconName; title?: string; x?: Text; items?: string[] }
  | FigureBlock
  | { t: 'table'; head: string[]; rows: (string | number)[][]; cap?: string }
  | { t: 'cards'; cols?: 2 | 3 | 4 | 5; items: { t: string; x?: string; i?: IconName; tone?: CardTone }[] }
  | { t: 'steps'; start?: number; items: { t: string; x?: string }[] }
  | { t: 'compare'; cols: { t: string; items: string[]; i?: IconName; tone?: CardTone }[] }
  | { t: 'kv'; items: [string, string][] }
  /* Nghĩa các sao ở một cung, lấy từ data/sao-o-cung. nhom: thứ tự nhóm sao trong cung */
  | { t: 'sao'; cung: CungId; nhom: number }
  /* Tính chất đầy đủ của một sao (cặp sao luận chung), lấy từ data/sao-nhap-mon */
  | { t: 'saoNm'; star: string }
  | { t: 'link'; href: string; title: string; x?: string; i?: IconName }

export interface Lesson {
  id: string
  title: string
  sub?: string
  i: IconName
  /* số phút đọc */
  min: number
  goals?: string[]
  blocks: Block[]
  remember?: string[]
}

export interface Part {
  id: string
  no: string
  title: string
  desc: string
  lessons: Lesson[]
  link?: { href: string; i: IconName; t: string; x: string }
  locked?: boolean
  lockText?: string
}

export interface Course {
  id: string
  status: 'open' | 'soon'
  level: string
  short: string
  icon: IconName
  title: string
  sub: string
  desc: string
  hours?: number
  long?: string
  audience?: string
  forWho?: string[]
  outcomes?: string[]
  source?: { book: string; author: string; year: number | string; note: string }
}

export interface GlossaryEntry { t: string; d: string; alias?: string[] }
