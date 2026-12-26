import { useState } from 'react'
import { Link } from 'react-router'
import { CHI } from '@/domain/dia-chi'
import { anSao, type Birth } from '@/domain/an-sao'
import { cungAt } from '@/domain/la-so'
import { brightAt, CHINH, STARS } from '@/data/stars'
import { cn } from '@/lib/utils'
import type { FigureOptions } from '@/types/content'
import { Board } from '../ui/Board'
import { FieldGrid, FootNote, GioField, MonthField, NumberField, SexField, YearField } from '../ui/controls'
import { BrightBadge, HanhText, InfoBox, InfoTitle, Tag } from '../ui/display'

/* Từ điển ghi "Thái Âm (Nguyệt)", "Thái Dương (Nhật)" nên so phần đầu tên */
const chinhByName = (name: string) => CHINH.find((s) => s.name.startsWith(name))!
const phuId = (name: string) => STARS.find((s) => s.name === name)?.id
/* Ô nhỏ chỉ đủ chỗ cho các phụ tinh mạnh, phần còn lại xem ở khung chi tiết */
const STRONG = new Set(['Lộc Tồn', 'Kình Dương', 'Đà La', 'Địa Kiếp', 'Địa Không', 'Hỏa Tinh', 'Linh Tinh', 'Tả Phù', 'Hữu Bật', 'Văn Xương', 'Văn Khúc', 'Thiên Khôi', 'Thiên Việt', 'Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Hóa Kỵ', 'Thiên Không', 'Thiên Mã', 'Đào Hoa', 'Hồng Loan', 'Thiên Hình'])
const SMALL = 'text-[calc(0.65rem/var(--k))] leading-tight @md:text-xs'

/** Lá số an tự động. fixed: chỉ xem, không cho nhập ngày sinh */
export function AnSao({ year = 1988, month = 3, day = 21, gio = 7, sex = 'nu', fixed, sel: first }: FigureOptions['anSao']) {
  const [birth, setBirth] = useState<Birth>({ year, month, day, gio, sex })
  const set = (part: Partial<Birth>) => setBirth({ ...birth, ...part })
  const laSo = anSao(birth)
  const [picked, setPicked] = useState<number | null>(first ?? null)
  const sel = picked ?? laSo.menh, cung = laSo.palaces[sel]

  return (
    <>
      {!fixed && (
        <FieldGrid>
          <YearField value={birth.year} onChange={(v) => set({ year: v })} />
          <MonthField value={birth.month} onChange={(v) => set({ month: v })} />
          <NumberField label="Ngày sinh âm lịch" min={1} max={30} value={birth.day} onChange={(v) => set({ day: v })} />
          <GioField label="Giờ sinh" value={birth.gio} onChange={(v) => set({ gio: v })} />
          <SexField value={birth.sex} onChange={(v) => set({ sex: v })} />
        </FieldGrid>
      )}
      <Board
        menh={laSo.menh}
        selected={sel}
        onSelect={setPicked}
        title={laSo.birth.name}
        note={<>
          <p>{laSo.birth.duong ? 'Dương' : 'Âm'} {birth.sex === 'nam' ? 'nam' : 'nữ'} · mạng {laSo.birth.napAm}</p>
          <p>{laSo.cuc.name}</p>
          <p>Thân cư {cungAt(laSo.than, laSo.menh).name}</p>
        </>}
        cell={(chi) => {
          const p = laSo.palaces[chi]
          return {
            corner: p.age,
            className: chi === laSo.menh || chi === laSo.than ? 'bg-sun-soft' : undefined,
            body: <>
              {p.chinh.map((name) => <b key={name} className="font-semibold">{name} <span className="font-normal text-muted-foreground">{brightAt(chinhByName(name), chi).replace('D', 'Đ')}</span></b>)}
              <span className={cn(SMALL, 'text-foreground/80')}>{p.phu.filter((s) => STRONG.has(s)).join(', ')}</span>
              {(p.tuan || p.triet) && <span className={cn(SMALL, 'font-semibold text-primary')}>{[p.tuan && 'Tuần', p.triet && 'Triệt'].filter(Boolean).join(' · ')}</span>}
            </>,
          }
        }}
      />
      <InfoBox className="mt-4">
        <InfoTitle icon="target">{cungAt(sel, laSo.menh).name} tại {CHI[sel]} <small>đại vận {cung.age}–{cung.age + 9} tuổi{sel === laSo.than && ' · cung an Thân'}</small></InfoTitle>
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
          {cung.chinh.length === 0 && 'Vô chính diệu: xem chính tinh ở cung xung chiếu.'}
          {cung.chinh.map((name) => {
            const star = chinhByName(name)
            return <Link key={name} to={`/tra-cuu/${star.id}`} className="inline-flex items-center gap-1.5 font-semibold underline underline-offset-3"><BrightBadge level={brightAt(star, sel)} />{name}</Link>
          })}
        </p>
        <p>
          <span className="text-muted-foreground">Phụ tinh: </span>
          {cung.phu.map((name, i) => <span key={name}>{i > 0 && ', '}<Link to={`/tra-cuu/${phuId(name)}`} className="underline decoration-rule underline-offset-3 hover:decoration-current">{name}</Link></span>)}
        </p>
        <p className="flex flex-wrap gap-1.5">
          <Tag>Vòng Tràng Sinh: {cung.truongSinh}</Tag>
          {cung.tuan && <Tag>Tuần</Tag>}
          {cung.triet && <Tag>Triệt</Tag>}
          <Tag>Bản mệnh <HanhText h={laSo.birth.hanh} /></Tag>
        </p>
      </InfoBox>
      <FootNote icon="info">Số ở góc ô là tuổi (âm) bắt đầu đại vận. Chữ sau tên sao là độ sáng: M miếu, V vượng, Đ đắc, B bình hòa, H hãm. Ô nền vàng là cung Mệnh và cung Thân.</FootNote>
    </>
  )
}
