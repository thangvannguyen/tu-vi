/* Đọc các tệp nghĩa sao của sách nhập môn. Mỗi dòng bắt đầu bằng một ký hiệu:
   # sao, sao @trang     @Mục (tên cung hoặc chủ đề)
   + tốt | nghĩa         ~ vừa | nghĩa         - xấu | nghĩa
   " câu phú | lời giải  ! lưu ý               * nguyên tắc chung cho mọi cung
   Dòng không có ký hiệu là đoạn văn */
export type MucTone = '+' | '~' | '-'
export interface MucRow { tone: MucTone; cond: string; text: string }
export interface Muc { title: string; cung: boolean; ps: string[]; rows: MucRow[]; phu: [phu: string, nghia: string][]; notes: string[] }
export interface SaoNhapMon { stars: string[]; page: number; rule?: string; muc: Muc[] }

const CUNG = ['Mệnh', 'Phụ Mẫu', 'Phúc Đức', 'Điền Trạch', 'Quan Lộc', 'Nô Bộc', 'Thiên Di', 'Tật Ách', 'Tài Bạch', 'Tử Tức', 'Phu Thê', 'Huynh Đệ', 'Hạn', 'Ở các cung']
const split = (s: string) => { const i = s.indexOf(' | '); return [s.slice(0, i), s.slice(i + 3)] as [string, string] }
const newMuc = (title: string): Muc => ({ title, cung: title.split(', ').every((x) => CUNG.includes(x)), ps: [], rows: [], phu: [], notes: [] })

export function parseNhapMon(raw: string): SaoNhapMon[] {
  const out: SaoNhapMon[] = []
  for (const line of raw.trim().split('\n')) {
    if (!line) continue
    const body = line.slice(2), sao = out[out.length - 1], muc = sao?.muc[sao.muc.length - 1]
    if (line.startsWith('# ')) {
      const [name, page] = body.split(' @')
      out.push({ stars: name.split(', '), page: Number(page), muc: [newMuc('')] })
    } else if (line[0] === '@') sao.muc.push(newMuc(line.slice(1)))
    else if (line.startsWith('* ')) sao.rule = body
    else if (line.startsWith('! ')) muc.notes.push(body)
    else if (line.startsWith('" ')) muc.phu.push(split(body))
    else if (/^[+~-] /.test(line)) {
      const [cond, text] = split(body)
      muc.rows.push({ tone: line[0] as MucTone, cond, text })
    } else muc.ps.push(line)
  }
  return out
}
