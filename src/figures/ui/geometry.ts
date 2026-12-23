/* Hình học cho sơ đồ SVG */
export type Point = readonly [number, number]

export const round1 = (n: number) => Math.round(n * 10) / 10
export const round2 = (n: number) => Math.round(n * 100) / 100

/** Điểm trên đường tròn; góc tính bằng độ, 0° ở bên phải, tăng theo chiều kim đồng hồ */
export function polar(cx: number, cy: number, r: number, deg: number): Point {
  const a = (deg * Math.PI) / 180
  return [round1(cx + r * Math.cos(a)), round1(cy + r * Math.sin(a))]
}

/** Cung tròn đi theo chiều kim đồng hồ */
export const arcPath = ([x1, y1]: Point, [x2, y2]: Point, r: number) => `M${x1} ${y1} A${r} ${r} 0 0 1 ${x2} ${y2}`
export const toPoints = (points: Point[]) => points.map((p) => p.join(',')).join(' ')
