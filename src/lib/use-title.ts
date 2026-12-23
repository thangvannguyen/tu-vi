import { useEffect } from 'react'

const SITE = 'Tử Vi Học Đường'
/** Đặt tiêu đề tab trình duyệt */
export function useTitle(title?: string) {
  useEffect(() => { document.title = title ? `${title} · ${SITE}` : `${SITE} · Học Tử Vi dễ hiểu, có minh họa` }, [title])
}
