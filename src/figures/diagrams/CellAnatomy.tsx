import { Caption } from '../ui/display'

const LEGEND = [
  ['Can Chi của cung', 'Ví dụ: Kỷ Tỵ. Chi luôn cố định theo vị trí ô.'],
  ['Số đại vận', 'Tuổi bắt đầu đại vận 10 năm tại cung này (vd: 33).'],
  ['Tên cung', 'Một trong 12 cung: Mệnh, Phụ Mẫu, Phúc Đức…'],
  ['Chính tinh', 'Sao chính, in to nhất, kèm độ sáng (M, V, Đ, B, H).'],
  ['Cát tinh', 'Sao tốt — thường ghi bên trái.'],
  ['Hung tinh', 'Sao xấu — thường ghi bên phải.'],
  ['Vòng Trường Sinh', 'Sao vòng Trường Sinh, ghi giữa đáy ô.'],
  ['Tiểu hạn', 'Chi năm có tiểu hạn đi qua cung này.'],
  ['Nguyệt hạn', 'Tháng (âm lịch) tương ứng.'],
]

const No = ({ n }: { n: number }) => <i className="mr-1 inline-grid size-4.5 place-items-center rounded-full bg-primary align-[0.1em] text-[calc(0.65rem/var(--k))] font-bold text-primary-foreground not-italic">{n}</i>
const Lines = ({ items }: { items: string[] }) => items.map((s) => <span key={s} className="block">{s}</span>)

/** Một ô cung mẫu với các phần được đánh số */
export function CellAnatomy() {
  return (
    <>
      <div className="grid items-center gap-6 @xl:grid-cols-2">
        <div className="mx-auto flex aspect-square w-full max-w-[21rem] flex-col border-[1.5px] border-foreground/70 bg-card p-2.5 text-[calc(0.8rem/var(--k))]">
          <div className="flex justify-between font-semibold"><span><No n={1} />Kỷ Tỵ</span><span><No n={2} />33</span></div>
          <p className="mt-1 text-center font-bold tracking-wide text-primary"><No n={3} />QUAN LỘC</p>
          <div className="my-1.5 text-center text-base leading-snug font-bold text-hoa [&_em]:text-sm [&_em]:font-semibold [&_em]:text-foreground/80 [&_em]:not-italic">
            <p><No n={4} />TỬ VI <em>(M)</em></p><p>THẤT SÁT <em>(V)</em></p>
          </div>
          <div className="grid flex-1 grid-cols-2 gap-2 text-xs leading-relaxed">
            <div className="text-jade"><No n={5} /><Lines items={['Hóa Quyền', 'Thiên Khôi', 'Tả Phù', 'Ân Quang']} /></div>
            <div className="text-right text-foreground/80"><No n={6} /><Lines items={['Đà La', 'Thiên Hình', 'L. Tang Môn', 'Quan Phủ']} /></div>
          </div>
          <div className="flex justify-between border-t border-dashed pt-1.5 text-xs font-semibold"><span><No n={8} />Dậu</span><span className="text-gold"><No n={7} />Lâm Quan</span><span><No n={9} />Th.5</span></div>
        </div>
        <ol className="list-decimal space-y-1.5 pl-6 text-sm leading-relaxed marker:font-bold marker:text-primary">
          {LEGEND.map(([name, text]) => <li key={name}><b>{name}</b> — {text}</li>)}
        </ol>
      </div>
      <Caption>Chữ “L.” trước tên sao nghĩa là <b>sao lưu</b> (chỉ có tác dụng trong năm đang xem).</Caption>
    </>
  )
}
