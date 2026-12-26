/* Chế độ đọc sách: chỗ đang đọc, cỡ chữ, nền giấy (lưu ở "tvhd.book", "tvhd.bookFs", "tvhd.paper") */
import { applyTheme, initTheme } from './theme'
import { useSyncExternalStore } from 'react'
import { getItem, setItem, useStored } from './store'

/** at: chỗ đang đọc trong bài, 0 → 1, tính theo cột nên không phụ thuộc cỡ chữ và màn hình */
export interface BookMark { l: string; at: number }
type BookMarks = Record<string, BookMark>
const NONE: BookMarks = {}

export const getMark = (cid: string): BookMark | undefined => getItem('book', NONE)[cid]
export const useMark = (cid: string): BookMark | undefined => useStored('book', NONE)[cid]
export const setMark = (cid: string, m: BookMark) => setItem('book', { ...getItem('book', NONE), [cid]: m })

/** Bìa từng quyển: nền, mực vẽ, điểm nhấn. edge: mép bìa ló ra khi đang đọc, nếu nền quá chói */
const LOOKS: Record<string, { bg: string; ink: string; hot: string; edge?: string }> = {
  'nhap-mon': { bg: '#9c2f78', ink: '#fff4d6', hot: '#ffc928' },
  'can-ban': { bg: '#ffc928', ink: '#431238', hot: '#c0331f', edge: '#431238' },
  'chuyen-sau': { bg: '#240a20', ink: '#f3cf6b', hot: '#f0573f' },
}
export const coverLook = (cid: string) => LOOKS[cid] ?? { bg: '#431238', ink: '#ffffff', hot: '#ffc928' }
export const coverColor = (cid: string) => LOOKS[cid]?.edge ?? coverLook(cid).bg

export const BOOK_FS = [16, 18, 20, 22, 25]
/** Điện thoại cầm gần mắt: chữ nhỏ hơn một bậc để mỗi trang chứa được nhiều hơn */
const PHONE_FS = [14, 15, 16, 18, 20]
const PHONE = '(max-width: 639px), (max-height: 499px)'
const onPhone = (f: () => void) => { const m = matchMedia(PHONE); m.addEventListener('change', f); return () => m.removeEventListener('change', f) }
export const usePhone = () => useSyncExternalStore(onPhone, () => matchMedia(PHONE).matches)

export const useBookFs = () => {
  const saved = useStored('bookFs', 1), sizes = usePhone() ? PHONE_FS : BOOK_FS
  return { i: saved, px: sizes[saved] ?? sizes[1], set: (i: number) => setItem('bookFs', Math.min(BOOK_FS.length - 1, Math.max(0, i))) }
}

export type Paper = 'trang' | 'giay' | 'toi'
export const PAPERS: { id: Paper; label: string; bg: string; fg: string; desk: string }[] = [
  { id: 'trang', label: 'Trắng', bg: '#ffffff', fg: '#1f1320', desk: '#e4dfe5' },
  { id: 'giay', label: 'Giấy', bg: '#f7f0e1', fg: '#33261c', desk: '#d8c9ab' },
  { id: 'toi', label: 'Tối', bg: '#170e16', fg: '#f4ebf2', desk: '#0b060a' },
]
/** Chưa chọn nền: theo giao diện sáng/tối của trang */
export function usePaper() {
  const saved = useStored<Paper | null>('paper', null)
  const theme = useStored<'light' | 'dark' | null>('theme', null)
  const dark = theme ? theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
  return { paper: saved ?? (dark ? 'toi' : 'trang'), setPaper: (p: Paper) => setItem('paper', p) } as const
}
/** Đặt lên <html> để ngăn trượt, bảng chọn (nằm ngoài khung đọc) cũng đổi màu theo. Trả về hàm hoàn nguyên */
export function applyPaper(p: Paper) {
  const root = document.documentElement
  applyTheme(p === 'toi' ? 'dark' : 'light', PAPERS.find((x) => x.id === p)!.desk)
  root.dataset.paper = p
  return () => { delete root.dataset.paper; initTheme() }
}

/* Toàn màn hình thật của trình duyệt. iPhone không hỗ trợ: trang đọc vẫn phủ kín cửa sổ */
export const canFullscreen = () => typeof document.documentElement.requestFullscreen === 'function'
export const enterFullscreen = () => { if (canFullscreen() && !document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => { /* bị từ chối */ }) }
export const exitFullscreen = () => { if (document.fullscreenElement) document.exitFullscreen().catch(() => { /* đã thoát */ }) }
