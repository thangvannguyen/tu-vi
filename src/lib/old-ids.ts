/* Khóa từng mang mã cũ, nay đặt theo tên. Link cũ và dữ liệu đã lưu trong máy đều được chuyển sang tên mới */
import { getItem, setItem, type LastLesson, type Progress } from './store'

const NEW_ID: Record<string, string> = { tvnkc: 'nhap-mon', 'cntv-q1': 'can-ban', 'cntv-q2': 'chuyen-sau' }

/** /khoa-hoc/tvnkc → /khoa-hoc/nhap-mon; đường dẫn khác giữ nguyên */
export const newPath = (path: string) => path.replace(/^\/(khoa-hoc|hoc|doc)\/([^/]+)/, (all, page: string, cid: string) => (Object.hasOwn(NEW_ID, cid) ? `/${page}/${NEW_ID[cid]}` : all))

/** Chuyển tiến độ, bài học gần nhất và chỗ đang đọc sách. Đã có dữ liệu ở tên mới thì gộp, bản mới được ưu tiên */
export function moveSaved() {
  const olds = Object.keys(NEW_ID)
  const progress = getItem<Progress>('progress', {})
  if (olds.some((o) => o in progress)) {
    const next = { ...progress }
    for (const o of olds) if (next[o]) { next[NEW_ID[o]] = { ...next[o], ...next[NEW_ID[o]] }; delete next[o] }
    setItem('progress', next)
  }
  const book = getItem<Record<string, unknown>>('book', {})
  if (olds.some((o) => o in book)) {
    const next = { ...book }
    for (const o of olds) if (o in next) { next[NEW_ID[o]] ??= next[o]; delete next[o] }
    setItem('book', next)
  }
  const last = getItem<LastLesson | null>('last', null)
  if (last && Object.hasOwn(NEW_ID, last.c)) setItem('last', { ...last, c: NEW_ID[last.c] })
}
