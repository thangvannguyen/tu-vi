import { useState } from 'react'
import { yearInfo } from '@/domain/can-chi'
import { CHI, mod12 } from '@/domain/dia-chi'
import { cungAt } from '@/domain/la-so'
import { thangGieng, tieuHan, tieuHanYearAt, type Sex } from '@/domain/van-han'
import { Board } from '../ui/Board'
import { CELL_TONE } from '../ui/board-parts'
import { ChiField, FieldGrid, MonthField, SexField, YearField } from '../ui/controls'
import { InfoBox, InfoTitle, Inset, SideBySide } from '../ui/display'

/** Cung tiểu hạn của một năm và nguyệt hạn từng cung. Mặc định là lá số mẫu trong sách */
export function TieuHan() {
  const [birthYear, setBirthYear] = useState(2008)
  const [sex, setSex] = useState<Sex>('nam')
  const [year, setYear] = useState(() => new Date().getFullYear())
  const [month, setMonth] = useState(7)
  const [gio, setGio] = useState(5)
  const [menh, setMenh] = useState(3)

  const birthChi = yearInfo(birthYear).chi, viewed = yearInfo(year)
  const han = tieuHan(birthChi, sex, viewed.chi), gieng = thangGieng(han, month, gio)
  const cungName = cungAt(han, menh).name

  return (
    <>
      <FieldGrid>
        <YearField value={birthYear} onChange={setBirthYear} />
        <SexField value={sex} onChange={setSex} />
        <YearField label="Năm muốn xem" value={year} onChange={setYear} />
        <MonthField value={month} onChange={setMonth} />
        <ChiField label="Giờ sinh" value={gio} onChange={setGio} />
        <ChiField label="Cung Mệnh tại" value={menh} onChange={setMenh} />
      </FieldGrid>
      <SideBySide figure={
        <Board
          menh={menh}
          selected={han}
          title={`Năm ${year}`}
          note={<><p>{viewed.name} · {year - birthYear + 1} tuổi âm</p><p className="text-foreground">Chữ trong ô: năm (Chi) có tiểu hạn đi qua cung đó.<br />“tháng …”: nguyệt hạn năm {year}.</p></>}
          cell={(chi) => ({
            className: chi === han ? CELL_TONE.chinh : '',
            body: <><b className="text-sm font-bold @md:text-base">{CHI[tieuHanYearAt(birthChi, sex, chi)]}</b><span className="text-muted-foreground">tháng {mod12(chi - gieng) + 1}</span></>,
          })}
        />
      }>
        <InfoBox>
          <InfoTitle icon="calendar">Tiểu hạn {year} tại <b>{cungName}</b> ({CHI[han]})</InfoTitle>
          <p className="text-sm">Trong năm, lĩnh vực của cung <b>{cungName}</b> thường được quan tâm nhiều hơn. Tốt xấu xem tam phương tứ chính của cung này.</p>
          <Inset><b>Nguyệt hạn (cách 2)</b>: từ cung tiểu hạn kể là tháng 1, đếm <b>ngược</b> đến tháng sinh; tại đó kể là giờ Tý, đếm <b>thuận</b> đến giờ sinh → đó là tháng Giêng của năm, rồi đi thuận cho các tháng sau.</Inset>
        </InfoBox>
      </SideBySide>
    </>
  )
}
