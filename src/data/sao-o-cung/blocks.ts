/* Phần "đủ mọi sao" của một bài học: mỗi nhóm sao một tiêu đề, kèm nghĩa của từng sao */
import type { Block } from '@/types/content'
import { SAO_O_CUNG, type CungId } from '.'

export const saoBlocks = (cung: CungId): Block[] =>
  SAO_O_CUNG[cung].nhom.flatMap((n, nhom): Block[] => [{ t: 'h', x: n.title }, { t: 'sao', cung, nhom }])
