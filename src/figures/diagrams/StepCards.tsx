import { Fragment, type ReactNode } from 'react'
import { Icon, type IconName } from '@/components/icons'

/** Các thẻ bước đánh số, nối nhau bằng mũi tên */
function StepCards({ steps }: { steps: { icon: IconName; title: string; body: ReactNode }[] }) {
  return (
    <div className="flex flex-col items-stretch gap-2 pt-3 @xl:flex-row">
      {steps.map((s, i) => (
        <Fragment key={s.title}>
          {i > 0 && <Icon name="right" className="mb-3 rotate-90 self-center text-primary @xl:mb-0 @xl:rotate-0" />}
          <div className="relative flex flex-1 flex-col items-center rounded-lg border bg-card px-3.5 pt-5 pb-4 text-center">
            <span className="absolute -top-3 grid size-6 place-items-center rounded bg-primary text-xs font-bold text-primary-foreground">{i + 1}</span>
            <Icon name={s.icon} className="size-7 text-primary" />
            <b className="mt-1 text-lg leading-snug font-bold">{s.title}</b>
            {s.body}
          </div>
        </Fragment>
      ))}
    </div>
  )
}

const goal = (sub: string, text: string) => (
  <>
    <span className="text-sm text-muted-foreground">{sub}</span>
    <p className="mt-1.5 text-sm leading-relaxed text-foreground/80">{text}</p>
  </>
)
/** Ba tầng của việc xem Tử Vi */
export function TriThuanChe() {
  return (
    <StepCards steps={[
      { icon: 'eye', title: 'Tri mệnh', body: goal('Biết mệnh', 'Hiểu lá số của mình: mạnh ở đâu, yếu ở đâu, giai đoạn nào thuận – nghịch.') },
      { icon: 'compass', title: 'Thuận mệnh', body: goal('Thuận theo', 'Chọn hướng đi, nghề nghiệp, thời điểm phù hợp; tránh làm ngược với vận.') },
      { icon: 'seed', title: 'Chế mệnh', body: goal('Cải biến', 'Tu dưỡng Thân – Khẩu – Ý, tích phúc đức để thay đổi dần số mệnh.') },
    ]} />
  )
}

const checklist = (items: string[]) => (
  <ul className="mt-2 list-disc space-y-1.5 self-stretch pl-4.5 text-left text-sm leading-relaxed text-foreground/80 marker:text-primary">{items.map((x) => <li key={x}>{x}</li>)}</ul>
)
/** Ba câu hỏi khi xem hạn một cung */
export function DongFlow() {
  return (
    <StepCards steps={[
      { icon: 'target', title: 'Có “động” không?', body: checklist(['Tiểu hạn hoặc lưu niên đại hạn rơi vào cung đó.', 'Lưu Thái Tuế, Lưu Thiên Mã đóng / chiếu / tam hợp cung đó.', 'Gặp thêm Thái Tuế, Thiên Mã cố định cùng chỗ → càng chắc.']) },
      { icon: 'scale', title: 'Động tốt hay xấu?', body: checklist(['Đếm Tang–Hổ, Khốc–Hư, Kình–Đà (lưu + cố định, tối đa 12 sao) trong tam phương tứ chính.', 'Phải đủ cặp mới đếm.', 'Càng nhiều càng phiền.']) },
      { icon: 'calendar', title: 'Vào tháng nào?', body: checklist(['Xem số tháng ghi ở cung đó.', 'Và tháng ghi ở cung xung chiếu, hai cung tam hợp.']) },
    ]} />
  )
}
