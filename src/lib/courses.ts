/* Truy vấn khóa học, bài học và tiến độ */
import { COURSE_PARTS, COURSES } from '@/data/courses'
import type { Lesson, Part } from '@/types/content'
import type { Progress } from './store'

/** Bài học kèm phần chứa nó và số thứ tự trong khóa */
export type FlatLesson = Lesson & { part: Part; n: number }

const FLAT: Record<string, FlatLesson[]> = Object.fromEntries(
  Object.entries(COURSE_PARTS).map(([cid, parts]) => [
    cid,
    parts.flatMap((part) => part.lessons.map((l) => ({ ...l, part }))).map((l, i) => ({ ...l, n: i + 1 })),
  ]),
)

export const findCourse = (cid: string) => COURSES.find((c) => c.id === cid)
export const flatLessons = (cid: string): FlatLesson[] => FLAT[cid] ?? []

/** Số thứ tự của bài trong khóa, theo đường dẫn #/hoc/<khóa>/<bài> */
export const lessonNo = (href: string) => {
  const [, , cid, lid] = href.split('/')
  return flatLessons(cid).find((l) => l.id === lid)?.n
}

export function courseStats(cid: string, progress: Progress) {
  const all = flatLessons(cid), done = all.filter((l) => progress[cid]?.[l.id]?.done).length
  return { total: all.length, done, pct: all.length ? Math.round((done / all.length) * 100) : 0 }
}

/** Đường dẫn vào một phần: bài đầu tiên, hoặc trang tra cứu thay cho bài */
export const partLink = (cid: string, p: Part) => (p.locked ? undefined : p.lessons.length ? `/hoc/${cid}/${p.lessons[0].id}` : p.link?.href.slice(1))
