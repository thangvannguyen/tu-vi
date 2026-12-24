import { HashRouter, Route, Routes } from 'react-router'
import { SiteLayout } from '@/components/layout/SiteLayout'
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

/* Dùng HashRouter (#/duong-dan): chạy được cả khi mở file trực tiếp */
export default function App() {
  return (
    <HashRouter>
      <Routes>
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
      </Routes>
    </HashRouter>
  )
}
