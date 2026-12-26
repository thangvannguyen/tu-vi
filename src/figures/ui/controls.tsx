/* Ô nhập, ô chọn và nút của các công cụ */
import { useState, type ReactNode } from 'react'
import { Icon } from '@/components/icons'
import { CHI, GIO } from '@/domain/dia-chi'
import type { Sex } from '@/domain/van-han'
import { cn } from '@/lib/utils'

const control = 'h-11 w-full min-w-0 rounded border border-input bg-background px-3 text-[calc(0.95rem/var(--k))] text-foreground outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 disabled:opacity-50'

export function Field({ label, children, className }: { label: ReactNode; children: ReactNode; className?: string }) {
  return (
    <label className={cn('block min-w-0 text-sm', className)}>
      <span className="mb-1.5 block font-medium">{label}</span>
      {children}
    </label>
  )
}

export function FieldGrid({ children }: { children: ReactNode }) {
  return <div className="mb-4 grid grid-cols-[repeat(auto-fit,minmax(10.5rem,1fr))] items-end gap-3 *:max-w-88">{children}</div>
}

export type Option<T> = readonly [value: T, label: string]

export function Select<T extends string | number>({ value, options, onChange, label, disabled }: { value: T; options: readonly Option<T>[]; onChange: (v: T) => void; label?: string; disabled?: boolean }) {
  return (
    <select aria-label={label} value={value} disabled={disabled} onChange={(e) => onChange(options[e.target.selectedIndex][0])} className={control}>
      {options.map(([v, text]) => <option key={v} value={v}>{text}</option>)}
    </select>
  )
}

export function SelectField<T extends string | number>({ label, ...props }: { label: string; value: T; options: readonly Option<T>[]; onChange: (v: T) => void }) {
  return <Field label={label}><Select {...props} /></Field>
}

/* Giữ nguyên chữ đang gõ dở; chỉ báo ra ngoài khi giá trị hợp lệ, rời ô thì trả về giá trị cuối cùng hợp lệ */
function DraftInput<T extends string | number>({ value, parse, onChange, className, ...props }: { value: T; parse: (text: string) => T | null; onChange: (v: T) => void } & Omit<React.ComponentProps<'input'>, 'value' | 'onChange'>) {
  const [draft, setDraft] = useState({ value, text: String(value) })
  if (draft.value !== value) setDraft({ value, text: String(value) })
  return (
    <input
      {...props}
      className={cn(control, className)}
      value={draft.text}
      onChange={(e) => {
        const text = e.target.value, next = parse(text)
        setDraft({ value: next ?? value, text })
        if (next != null) onChange(next)
      }}
      onBlur={() => setDraft({ value, text: String(value) })}
    />
  )
}

interface NumberProps { value: number; onChange: (v: number) => void; min: number; max: number; step?: number; label?: string; className?: string; disabled?: boolean }
export function NumberInput({ min, max, step = 1, label, ...props }: NumberProps) {
  const parse = (text: string) => {
    const n = Number(text)
    return text !== '' && n >= min && n <= max && (step < 1 || Number.isInteger(n)) ? n : null
  }
  return <DraftInput type="number" inputMode="decimal" aria-label={label} min={min} max={max} step={step} parse={parse} {...props} />
}
export function NumberField({ label, ...props }: NumberProps & { label: string }) {
  return <Field label={label}><NumberInput {...props} /></Field>
}
export function YearField({ label = 'Năm sinh âm lịch', ...props }: { label?: string; value: number; onChange: (v: number) => void }) {
  return <NumberField label={label} min={1900} max={2100} {...props} />
}

const nonEmpty = (text: string) => text || null
export function DateField({ label, ...props }: { label: string; value: string; onChange: (v: string) => void }) {
  return <Field label={label}><DraftInput type="date" parse={nonEmpty} {...props} /></Field>
}
/** value: dạng "hh:mm" */
export function TimeField({ label, ...props }: { label: string; value: string; onChange: (v: string) => void }) {
  return <Field label={label}><DraftInput type="time" parse={nonEmpty} {...props} /></Field>
}

export function RangeField({ label, ...props }: { label: ReactNode; value: number; min: number; max: number; onChange: (v: number) => void }) {
  return (
    <Field label={label}>
      <input type="range" {...props} onChange={(e) => props.onChange(Number(e.target.value))} className="h-6 w-full accent-primary" />
    </Field>
  )
}

const CHI_OPTIONS = CHI.map((name, i) => [i, name] as const)
const GIO_OPTIONS = CHI.map((name, i) => [i, `${name} (${GIO[i].text})`] as const)
const MONTH_OPTIONS = Array.from({ length: 12 }, (_, i) => [i + 1, `Tháng ${i + 1}`] as const)
type PickProps = { label: string; value: number; onChange: (v: number) => void }
export const ChiField = (p: PickProps) => <SelectField options={CHI_OPTIONS} {...p} />
export const GioField = (p: PickProps) => <SelectField options={GIO_OPTIONS} {...p} />
export const MonthField = (p: Omit<PickProps, 'label'>) => <SelectField label="Tháng sinh âm lịch" options={MONTH_OPTIONS} {...p} />
export function SexField({ options = [['nam', 'Nam'], ['nu', 'Nữ']], ...props }: { value: Sex; onChange: (v: Sex) => void; options?: Option<Sex>[] }) {
  return <SelectField label="Giới tính" options={options} {...props} />
}

/** Dãy nút chọn một */
export function Segmented<T extends string | number>({ options, value, onChange }: { options: readonly Option<T>[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="flex flex-wrap pt-px pl-px">
      {options.map(([v, text]) => (
        <button key={v} type="button" aria-pressed={v === value} onClick={() => onChange(v)}
          className={cn('-ml-px -mt-px min-h-10 border border-rule px-3 py-1.5 text-sm font-medium transition-colors', v === value ? 'bg-primary text-primary-foreground' : 'bg-background hover:bg-sun-soft')}>
          {text}
        </button>
      ))}
    </div>
  )
}

/** Nhóm nút <g> bấm được trong SVG, dùng được bằng bàn phím */
export function SvgButton({ label, pressed, onPress, children, className }: { label: string; pressed: boolean; onPress: () => void; children: ReactNode; className?: string }) {
  return (
    <g role="button" tabIndex={0} aria-label={label} aria-pressed={pressed} className={cn('group cursor-pointer outline-none', className)}
      onClick={onPress}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onPress() } }}>
      {children}
    </g>
  )
}

export function FootNote({ icon, children }: { icon: 'info' | 'alert' | 'heart'; children: ReactNode }) {
  return <p className="mt-4 flex gap-2 text-sm leading-relaxed text-muted-foreground"><Icon name={icon} className="mt-0.5 size-4.5 text-primary" /><span>{children}</span></p>
}
