import type { ReactNode } from 'react'
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router'
import { SiteLayout } from '@/components/layout/SiteLayout'
import { newPath } from '@/lib/old-ids'
import About from '@/pages/About'
import CoursePage from '@/pages/Course'
import Courses from '@/pages/Courses'
import Dictionary from '@/pages/Dictionary'
import Glossary from '@/pages/Glossary'
import Home from '@/pages/Home'
import LessonPage from '@/pages/Lesson'
import NotFound from '@/pages/NotFound'
import ReadPage from '@/pages/Read'
import StarPage from '@/pages/Star'
import { ToolPage, ToolsPage } from '@/pages/Tools'

/** Link cũ đã lưu hay đánh dấu (khóa còn mang mã cũ) tự chuyển sang tên mới */
function OldLinks({ children }: { children: ReactNode }) {
  const { pathname, search, state } = useLocation(), to = newPath(pathname)
  return to === pathname ? children : <Navigate replace to={to + search} state={state} />
}

/* Dùng HashRouter (#/duong-dan): chạy được cả khi mở file trực tiếp */
export default function App() {
  return (
    <HashRouter>
      <OldLinks><Routes>
        {/* Đọc sách phủ kín màn hình nên nằm ngoài khung trang */}
        <Route path="doc/:cid" element={<ReadPage />} />
        <Route path="doc/:cid/:lid" element={<ReadPage />} />
        <Route element={<SiteLayout />}>
          <Route index element={<Home />} />
          <Route path="khoa-hoc" element={<Courses />} />
          <Route path="khoa-hoc/:cid" element={<CoursePage />} />
          <Route path="hoc/:cid/:lid" element={<LessonPage />} />
          <Route path="tra-cuu" element={<Dictionary />} />
          <Route path="tra-cuu/:sid" element={<StarPage />} />
          <Route path="cong-cu" element={<ToolsPage />} />
          <Route path="cong-cu/:tid" element={<ToolPage />} />
          <Route path="thuat-ngu" element={<Glossary />} />
          <Route path="gioi-thieu" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes></OldLinks>
    </HashRouter>
  )
}
