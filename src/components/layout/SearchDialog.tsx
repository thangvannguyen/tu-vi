/* Tìm nhanh (⌘K hoặc phím /): bài học, sao, công cụ, thuật ngữ — gõ không dấu vẫn ra */
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command'
import { Icon, type IconName } from '@/components/icons'
import { COURSES } from '@/data/courses'
import { GLOSSARY } from '@/data/glossary'
import { STARS } from '@/data/stars'
import { TOOLS } from '@/data/tools'
import { flatLessons } from '@/lib/courses'
import { norm } from '@/lib/text'

interface Item { title: string; to: string; icon: IconName; keywords: string; desc?: string }

const GROUPS: [string, Item[]][] = [
  ['Bài học', COURSES.flatMap((c) => flatLessons(c.id).map((l) => ({ title: `Bài ${l.n}: ${l.title}`, to: `/hoc/${c.id}/${l.id}`, icon: 'lesson' as const, keywords: `${l.title} ${l.sub ?? ''}`, desc: c.short })))],
  ['Sao', STARS.map((s) => ({ title: s.name, to: `/tra-cuu/${s.id}`, icon: 'star', keywords: `${s.name} ${s.group}` }))],
  ['Công cụ', TOOLS.map((t) => ({ title: t.title, to: `/cong-cu/${t.id}`, icon: t.icon, keywords: `${t.title} ${t.desc}` }))],
  ['Thuật ngữ', GLOSSARY.map((g) => ({ title: g.t, to: `/thuat-ngu?q=${encodeURIComponent(g.t)}`, icon: 'tag', keywords: g.t, desc: g.d }))],
]

export function SearchDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const nav = useNavigate()
  const [q, setQ] = useState('')
  // Chưa gõ gì: chỉ gợi ý bài học và công cụ
  const groups = q.trim() ? GROUPS : GROUPS.filter(([name]) => name === 'Bài học' || name === 'Công cụ')
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = /input|textarea|select/i.test((document.activeElement as HTMLElement)?.tagName || '')
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) { e.preventDefault(); onOpenChange(true) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onOpenChange])

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange} title="Tìm kiếm" description="Tìm bài học, sao, công cụ, thuật ngữ" className="sm:max-w-xl">
      <Command filter={(value, search) => (norm(value).includes(norm(search.trim())) ? 1 : 0)}>
        <CommandInput value={q} onValueChange={setQ} placeholder="Tìm bài, sao, thuật ngữ… (gõ không dấu cũng được)" />
        <CommandList className="max-h-[min(60vh,28rem)]">
          <CommandEmpty>Không tìm thấy kết quả phù hợp.</CommandEmpty>
          {groups.map(([name, items]) => (
            <CommandGroup key={name} heading={name}>
              {items.map((it) => (
                <CommandItem key={it.to + it.title} value={`${it.keywords} ${it.title}`} onSelect={() => { onOpenChange(false); nav(it.to) }} className="gap-3 py-2.5">
                  <Icon name={it.icon} className="size-4.5 text-muted-foreground" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate">{it.title}</span>
                    {it.desc && <span className="block truncate text-xs text-muted-foreground">{it.desc}</span>}
                  </span>
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
        </CommandList>
      </Command>
    </CommandDialog>
  )
}
