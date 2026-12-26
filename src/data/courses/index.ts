/* Khóa học và nội dung từng khóa. Khóa chưa có nội dung (status 'soon') không cần khai báo trong COURSE_PARTS */
import type { Part } from '@/types/content'
import { CAN_BAN_PARTS } from './can-ban'
import { CHUYEN_SAU_PARTS } from './chuyen-sau'
import { NHAP_MON_PARTS } from './nhap-mon'

export { COURSES } from './catalog'
export const COURSE_PARTS: Record<string, Part[]> = {
  'nhap-mon': NHAP_MON_PARTS,
  'can-ban': CAN_BAN_PARTS,
  'chuyen-sau': CHUYEN_SAU_PARTS,
}
