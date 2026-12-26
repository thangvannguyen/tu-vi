/* Khung trang: thanh trên (máy tính), thanh tab dưới (điện thoại), chân trang */
import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'
import { Brand } from '@/components/brand/Seal'
import { Icon, type IconName } from '@/components/icons'
import { Toaster } from '@/components/ui/sonner'
import { exitFullscreen } from '@/lib/book'
import { useTheme } from '@/lib/theme'
import { cn } from '@/lib/utils'
import { SearchDialog } from './SearchDialog'

interface NavItem { to: string; label: string; icon: IconName; match: string[] }

const NAV: NavItem[] = [
  { to: '/gioi-thieu', label: 'Tử Vi là gì?', icon: 'info', match: ['/gioi-thieu'] },
  { to: '/khoa-hoc', label: 'Khóa học', icon: 'cap', match: ['/khoa-hoc', '/hoc/'] },
  { to: '/tra-cuu', label: 'Từ điển sao', icon: 'dict', match: ['/tra-cuu'] },
  { to: '/cong-cu', label: 'Công cụ', icon: 'tool', match: ['/cong-cu'] },
  { to: '/thuat-ngu', label: 'Thuật ngữ', icon: 'tag', match: ['/thuat-ngu'] },
]
const TABS: NavItem[] = [
  { to: '/', label: 'Trang chủ', icon: 'home', match: [] },
  { to: '/khoa-hoc', label: 'Học', icon: 'cap', match: ['/khoa-hoc', '/hoc/'] },
  { to: '/tra-cuu', label: 'Từ điển', icon: 'dict', match: ['/tra-cuu'] },
  { to: '/cong-cu', label: 'Công cụ', icon: 'tool', match: ['/cong-cu'] },
  { to: '/thuat-ngu', label: 'Thuật ngữ', icon: 'tag', match: ['/thuat-ngu'] },
]
const isOn = (path: string, n: NavItem) => (n.to === '/' ? path === '/' : n.match.some((m) => path.startsWith(m)))

const BAR_BUTTON = 'flex h-11 min-w-11 items-center justify-center gap-2 rounded px-2 text-panel-muted transition-colors hover:text-panel-foreground'

export function SiteLayout() {
  const { pathname } = useLocation()
  const [q, setQ] = useState(false)
  const inLesson = pathname.startsWith('/hoc/')
  const { theme, toggle } = useTheme()

  // Rời chế độ đọc sách (kể cả bằng nút quay lại của trình duyệt): trả lại cửa sổ bình thường
  useEffect(exitFullscreen, [])
  // Về đầu trang khi đổi trang
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])

  return (
    <div className="flex min-h-svh flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-md focus:bg-sun focus:px-3 focus:py-2 focus:text-sun-foreground">Bỏ qua, tới nội dung</a>
      <header className="sticky top-0 z-40 bg-panel text-panel-foreground">
        <div className="mx-auto flex h-14 max-w-[84rem] items-stretch gap-2 px-4 sm:gap-6 sm:px-6 lg:px-10">
          <Link to="/" aria-label="Tử Vi Học Đường, trang chủ" className="flex shrink-0 items-center"><Brand /></Link>
          <nav aria-label="Chính" className="hidden items-stretch gap-3.5 md:flex lg:gap-5">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} className={cn('flex items-center border-y-3 border-transparent text-sm font-medium whitespace-nowrap text-panel-muted transition-colors hover:text-panel-foreground', isOn(pathname, n) && 'border-b-sun text-panel-foreground')}>
                {n.label}
              </NavLink>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-1">
            <button type="button" onClick={() => setQ(true)} aria-label="Tìm kiếm" className={BAR_BUTTON}>
              <Icon name="search" /><span className="hidden text-sm lg:inline">Tìm kiếm</span>
            </button>
            <button type="button" onClick={toggle} aria-label={theme === 'dark' ? 'Chuyển sang nền sáng' : 'Chuyển sang nền tối'} className={BAR_BUTTON}>
              <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
            </button>
          </div>
        </div>
      </header>

      <main id="main" className="flex-1"><Outlet /></main>

      {!inLesson && (
        <footer className="bg-panel pb-16 text-panel-foreground md:pb-0">
          <div className="mx-auto grid max-w-[84rem] gap-x-16 gap-y-8 px-4 py-12 sm:px-6 md:grid-cols-[minmax(0,1fr)_auto] lg:px-10">
            <div className="max-w-xl">
              <Brand />
              <p className="mt-4 text-sm leading-relaxed text-panel-muted">Tử Vi là công cụ tham khảo để hiểu mình và sống chủ động, không thay thế lời khuyên y tế, pháp lý hay tài chính. Không ai có thể “xóa sao”, “đổi số” bằng tiền.</p>
            </div>
            <nav aria-label="Cuối trang" className="grid grid-cols-2 content-start gap-x-10 text-sm">
              {NAV.map((n) => <Link key={n.to} to={n.to} className="py-1.5 text-panel-muted hover:text-panel-foreground hover:underline">{n.label}</Link>)}
            </nav>
          </div>
        </footer>
      )}

      {/* Trong bài học, trang bài có thanh riêng ở đáy */}
      {!inLesson && (
        <nav aria-label="Điều hướng nhanh" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-rule bg-background pb-[env(safe-area-inset-bottom)] md:hidden">
          {TABS.map((t) => (
            <NavLink key={t.to} to={t.to} className={cn('flex min-h-15 flex-col items-center justify-center gap-1 border-t-3 text-xs font-medium whitespace-nowrap max-[359px]:text-[11px] max-[359px]:tracking-tight', isOn(pathname, t) ? 'border-primary text-primary' : 'border-transparent text-muted-foreground')}>
              <Icon name={t.icon} className="size-5.5" />{t.label}
            </NavLink>
          ))}
        </nav>
      )}

      <SearchDialog open={q} onOpenChange={setQ} />
      <Toaster position="bottom-center" mobileOffset={{ bottom: 76 }} />
    </div>
  )
}
