import { useEffect, useState } from 'react'

/** Giờ hiện tại, tự cập nhật khi sang phút mới */
export function useNow() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => { const t = window.setInterval(() => setNow((old) => { const n = new Date(); return n.getMinutes() === old.getMinutes() && n.getHours() === old.getHours() ? old : n }), 1000); return () => window.clearInterval(t) }, [])
  return now
}
