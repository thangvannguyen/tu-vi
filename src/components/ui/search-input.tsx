import { Icon } from '@/components/icons'
import { cn } from '@/lib/utils'
import { Input } from './input'

export function SearchInput({ value, onChange, label, className }: { value: string; onChange: (v: string) => void; label: string; className?: string }) {
  return (
    <div className={cn('relative', className)}>
      <Icon name="search" className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground" />
      <Input type="search" value={value} onChange={(e) => onChange(e.target.value)} placeholder={label} aria-label={label} className="h-11 bg-background pl-10 text-base md:text-base" />
    </div>
  )
}
