import type { ComponentProps } from 'react'
import { Link, useLocation } from 'react-router'

/** Mở sách ở chế độ đọc, phủ kín cửa sổ trình duyệt; toàn màn hình là nút riêng trong trang đọc. Không có lid: mở lại chỗ đang đọc dở */
export function BookLink({ cid, lid, ...props }: { cid: string; lid?: string } & Omit<ComponentProps<typeof Link>, 'to'>) {
  const { pathname } = useLocation()
  return (
    <Link {...props} to={lid ? `/doc/${cid}/${lid}` : `/doc/${cid}`} state={{ from: pathname }} />
  )
}
