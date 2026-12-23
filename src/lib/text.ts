/** Bỏ dấu để tìm kiếm: "Thiên Cơ" → "thien co" */
export const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase()

/** Bỏ ký hiệu định dạng của bài học (xem components/content/Md.tsx), chỉ giữ chữ */
export const plainText = (s: string) => s.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, term, label) => label || term).replace(/\*\*|==|\*/g, '')
