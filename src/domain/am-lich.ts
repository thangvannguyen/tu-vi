/* Đổi ngày dương lịch sang âm lịch Việt Nam, tính theo điểm sóc và trung khí (thuật toán thiên văn của Jean Meeus).
   Múi giờ +8 tới 1967, +7 từ 1968, khớp với bảng Tết ở can-chi.ts */
const { PI, sin, floor } = Math, DR = PI / 180
export interface LunarDate { day: number; month: number; year: number; leap: boolean }

const dayNumber = (d: number, m: number, y: number) => floor(Date.UTC(y, m - 1, d) / 864e5) + 2440588

/** Ngày (Julius) có trăng non thứ k kể từ 1/1/1900 */
function newMoon(k: number, tz: number) {
  const T = k / 1236.85, T2 = T * T, T3 = T2 * T
  const M = (359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3) * DR
  const Mp = (306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3) * DR
  const F = (21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3) * DR
  const base = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3 + 0.00033 * sin((166.56 + 132.87 * T - 0.009173 * T2) * DR)
  const c = (0.1734 - 0.000393 * T) * sin(M) + 0.0021 * sin(2 * M) - 0.4068 * sin(Mp) + 0.0161 * sin(2 * Mp) - 0.0004 * sin(3 * Mp) + 0.0104 * sin(2 * F) - 0.0051 * sin(M + Mp)
    - 0.0074 * sin(M - Mp) + 0.0004 * sin(2 * F + M) - 0.0004 * sin(2 * F - M) - 0.0006 * sin(2 * F + Mp) + 0.001 * sin(2 * F - Mp) + 0.0005 * sin(2 * Mp + M)
  const dt = T < -11 ? 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3 : -0.000278 + 0.000265 * T + 0.000262 * T2
  return floor(base + c - dt + 0.5 + tz / 24)
}
/** Cung hoàng đạo thứ mấy (0–11, mỗi cung 30°) mặt trời đang ở lúc đầu ngày */
function sunSector(jd: number, tz: number) {
  const T = (jd - 0.5 - tz / 24 - 2451545) / 36525, T2 = T * T
  const M = (357.5291 + 35999.0503 * T - 0.0001559 * T2 - 0.00000048 * T * T2) * DR
  const L = 280.46645 + 36000.76983 * T + 0.0003032 * T2 + (1.9146 - 0.004817 * T - 0.000014 * T2) * sin(M) + (0.019993 - 0.000101 * T) * sin(2 * M) + 0.00029 * sin(3 * M)
  return floor((((L % 360) + 360) % 360) / 30)
}
/** Ngày đầu tháng 11 âm (tháng có Đông chí) của một năm */
function month11(y: number, tz: number) {
  const k = floor((dayNumber(31, 12, y) - 2415021) / 29.530588853), nm = newMoon(k, tz)
  return sunSector(nm, tz) >= 9 ? newMoon(k - 1, tz) : nm
}
/** Tháng nhuận đứng thứ mấy sau tháng 11: tháng đầu tiên không có trung khí */
function leapOffset(a11: number, tz: number) {
  const k = floor((a11 - 2415021.076998695) / 29.530588853 + 0.5)
  let i = 1, last: number, arc = sunSector(newMoon(k + 1, tz), tz)
  do { last = arc; i++; arc = sunSector(newMoon(k + i, tz), tz) } while (arc !== last && i < 14)
  return i - 1
}

export function toLunar(d: number, m: number, y: number): LunarDate {
  const tz = y < 1968 ? 8 : 7, jd = dayNumber(d, m, y), k = floor((jd - 2415021.076998695) / 29.530588853)
  // Ước lượng có thể lệch một tháng khi trăng non rơi sát nửa đêm
  const start = [k + 1, k, k - 1].map((i) => newMoon(i, tz)).find((x) => x <= jd)!
  let a11 = month11(y, tz), b11 = a11, year = y
  if (a11 >= start) a11 = month11(y - 1, tz)
  else { year = y + 1; b11 = month11(y + 1, tz) }
  const diff = floor((start - a11) / 29)
  let month = diff + 11, leap = false
  if (b11 - a11 > 365) {
    const off = leapOffset(a11, tz)
    if (diff >= off) { month = diff + 10; leap = diff === off }
  }
  if (month > 12) month -= 12
  if (month >= 11 && diff < 4) year -= 1
  return { day: jd - start + 1, month, year, leap }
}
