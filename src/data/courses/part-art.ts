/* Hình của từng phần: tên một hình trong components/glossary/TermArt. Mỗi phần một hình, không trùng nhau */
const PART_ART: Record<string, Record<string, string>> = {
  'nhap-mon': { p0: 'Đương số', p1: 'Nhân quả', p2: 'Lá số', p3: 'Cung Mệnh', p4: 'Chính tinh', p5: 'Đại vận', p6: 'Chế mệnh' },
  'can-ban': { p1: 'Ngũ hành', p2: 'Trung tinh', p3: 'Cách cục', p4: 'Tam phương tứ chính', p5: 'Cung Thân', p6: 'Thuận mệnh' },
  'chuyen-sau': { p1: 'Âm dương', p2: 'Miếu', p3: 'An sao', p4: 'Thiên Thời', p5: 'Cung', p5b: 'Phụ tinh', p6: 'Tam hợp', p6b: 'Câu phú', p7: 'Tiểu vận', p8: 'Vô chính diệu', p9: 'Phúc đức' },
}
export const partArt = (cid: string, pid: string) => PART_ART[cid]?.[pid] ?? ''
