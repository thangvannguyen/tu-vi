/* Khóa học và nội dung từng khóa. Khóa chưa có nội dung (status 'soon') không cần khai báo trong COURSE_PARTS */
import type { Part } from '@/types/content'
import { CNTV_Q1_PARTS } from './cntv-q1'
import { CNTV_Q2_PARTS } from './cntv-q2'
import { TVNKC_PARTS } from './tvnkc'

export { COURSES } from './catalog'
export const COURSE_PARTS: Record<string, Part[]> = {
  tvnkc: TVNKC_PARTS,
  'cntv-q1': CNTV_Q1_PARTS,
  'cntv-q2': CNTV_Q2_PARTS,
}
