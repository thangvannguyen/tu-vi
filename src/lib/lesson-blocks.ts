import type { Block } from '@/types/content'
import { plainText } from './text'

export interface TocItem { id: string; text: string }

/** Số thứ tự của tiêu đề (cho mục lục) và của hình có tên, đếm từ đầu bài */
export function numbered(blocks: Block[]) {
  let heading = 0, figure = 0
  return blocks.map((b) => ({
    b,
    headingId: b.t === 'h' ? `muc-${++heading}` : undefined,
    figNo: b.t === 'fig' && b.title ? ++figure : undefined,
  }))
}

/** Mục lục "Trong bài" lấy từ các tiêu đề */
export const tocOf = (blocks: Block[]): TocItem[] => numbered(blocks).flatMap(({ b, headingId }) => (b.t === 'h' && headingId ? [{ id: headingId, text: plainText(b.x) }] : []))
