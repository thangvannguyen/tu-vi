/* Đổi giờ sinh do Việt Nam từng đổi múi giờ trước 13/06/1975 */
export type Region = 'nam' | 'bac'
export interface HourRule { minus: number; why: string; unsure?: boolean }

/** date: dạng yyyy-mm-dd (dương lịch), nên so sánh chuỗi là so sánh ngày */
export function hourRule(date: string, region: Region): HourRule {
  const within = (from: string, to: string) => date >= from && date <= to
  const south = region === 'nam'
  if (within('1943-01-01', '1945-03-31')) return { minus: 1, why: '01/01/1943 – 31/03/1945: cả nước trừ 1 giờ.' }
  if (within('1945-04-01', '1947-03-31')) {
    return south
      ? { minus: 2, why: '01/04/1945 – 31/03/1947: miền Nam trừ 2 giờ.' }
      : { minus: 0, why: '01/04/1945 – 31/03/1947: miền Bắc không đổi giờ.' }
  }
  if (within('1947-04-01', '1955-06-30')) {
    return south
      ? { minus: 1, why: '01/04/1947 – 30/06/1955: miền Nam trừ 1 giờ.' }
      : { minus: 0, unsure: true, why: '01/04/1947 – 30/06/1955: miền Bắc tùy vùng — nên lập cả 2 lá số (có đổi và không đổi) để đối chiếu.' }
  }
  if (within('1960-01-01', '1975-06-13')) {
    if (south) return { minus: 1, why: '01/01/1960 – 13/06/1975: miền Nam trừ 1 giờ.' }
    return date <= '1967-12-31'
      ? { minus: 1, why: '01/01/1960 – 31/12/1967: miền Bắc trừ 1 giờ.' }
      : { minus: 0, why: 'Từ 01/01/1968 miền Bắc không cần đổi giờ.' }
  }
  return { minus: 0, why: date > '1975-06-13' ? 'Sinh sau 13/06/1975: không cần đổi giờ.' : 'Giai đoạn này không cần đổi giờ.' }
}

/** Giờ sinh cách mốc đổi canh (giờ lẻ) không quá 15 phút */
export const isNearBoundary = (hour: number, minute: number) => (hour % 2 === 1 ? minute <= 15 : minute >= 45)
