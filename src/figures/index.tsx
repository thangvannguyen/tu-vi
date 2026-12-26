/* Danh sách sơ đồ và công cụ. Bài học gọi bằng khối { t: 'fig', d: '<tên>', o: {...} }.
   Thêm sơ đồ mới: khai báo tùy chọn trong FigureOptions (src/types/content.ts) rồi thêm một dòng ở đây. */
import type { ComponentType } from 'react'
import type { FigureName, FigureOptions } from '@/types/content'
import { Bars } from './diagrams/Bars'
import { BoardChi } from './diagrams/BoardChi'
import { BrightScale } from './diagrams/BrightScale'
import { CauseCycle } from './diagrams/CauseCycle'
import { CellAnatomy } from './diagrams/CellAnatomy'
import { Count518 } from './diagrams/Count518'
import { CungGrid } from './diagrams/CungGrid'
import { Donut } from './diagrams/Donut'
import { Doors } from './diagrams/Doors'
import { Inputs5 } from './diagrams/Inputs5'
import { Ladder5 } from './diagrams/Ladder5'
import { Lifeline } from './diagrams/Lifeline'
import { OrgChart } from './diagrams/OrgChart'
import { RelLadder } from './diagrams/RelLadder'
import { Split } from './diagrams/Split'
import { StarCards } from './diagrams/StarCards'
import { DongFlow, TriThuanChe } from './diagrams/StepCards'
import { VanLayers } from './diagrams/VanLayers'
import { BatQuai } from './interactive/BatQuai'
import { ChiWheel } from './interactive/ChiWheel'
import { Lake } from './interactive/Lake'
import { LinhHon } from './interactive/LinhHon'
import { NguHanh } from './interactive/NguHanh'
import { Ring } from './interactive/Ring'
import { SaoMap } from './interactive/SaoMap'
import { TamThuc } from './interactive/TamThuc'
import { AnSao } from './tools/AnSao'
import { AuNhi } from './tools/AuNhi'
import { BrightLookup } from './tools/BrightLookup'
import { CanChi } from './tools/CanChi'
import { CucMenh } from './tools/CucMenh'
import { CungPlacer } from './tools/CungPlacer'
import { DaiVan } from './tools/DaiVan'
import { DoiGio } from './tools/DoiGio'
import { GioClock } from './tools/GioClock'
import { LnDaiHan } from './tools/LnDaiHan'
import { PalaceScore } from './tools/PalaceScore'
import { PhamGio } from './tools/PhamGio'
import { Relation } from './tools/Relation'
import { SaoLuu } from './tools/SaoLuu'
import { SaoOCung } from './tools/SaoOCung'
import { TamPhuong } from './tools/TamPhuong'
import { TieuHan } from './tools/TieuHan'

const FIGURES: { [K in FigureName]: ComponentType<FigureOptions[K]> } = {
  anSao: AnSao, auNhi: AuNhi, bars: Bars, batQuai: BatQuai, boardChi: BoardChi, brightLookup: BrightLookup, brightScale: BrightScale, canChi: CanChi,
  causeCycle: CauseCycle, cellAnatomy: CellAnatomy, chiWheel: ChiWheel, count518: Count518, cucMenh: CucMenh,
  cungGrid: CungGrid, cungPlacer: CungPlacer, daiVan: DaiVan, doiGio: DoiGio, dongFlow: DongFlow, donut: Donut, doors: Doors,
  gioClock: GioClock, inputs5: Inputs5, ladder5: Ladder5, lake: Lake, lifeline: Lifeline, linhHon: LinhHon, lnDaiHan: LnDaiHan,
  nguHanh: NguHanh, orgChart: OrgChart, palaceScore: PalaceScore, phamGio: PhamGio, relation: Relation, relLadder: RelLadder,
  ring: Ring, saoLuu: SaoLuu, saoMap: SaoMap, saoOCung: SaoOCung, split: Split, starCards: StarCards, tamPhuong: TamPhuong, tamThuc: TamThuc, tieuHan: TieuHan,
  triThuanChe: TriThuanChe, vanLayers: VanLayers,
}

/* Kích thước bên trong sơ đồ tính theo bề rộng khung chứa (@container), không theo màn hình */
export function Figure({ name, options }: { name: FigureName; options?: FigureOptions[FigureName] }) {
  const Component = FIGURES[name] as ComponentType<object>
  return <div className="@container min-w-0 text-[calc(0.9375rem/var(--k))] leading-relaxed"><Component {...options} /></div>
}
