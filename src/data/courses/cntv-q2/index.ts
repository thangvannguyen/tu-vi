/* Nội dung khóa Cẩm nang tự học xem Tử Vi – Quyển 2, xếp theo phần */
import type { Part } from '@/types/content'
import tuQuyen1SangQuyen2 from './lessons/01-tu-quyen-1-sang-quyen-2'
import cacPhaiTuVi from './lessons/02-cac-phai-tu-vi'
import muoiHaiCungMoRong from './lessons/03-muoi-hai-cung-mo-rong'
import menhThanVaCacCung from './lessons/04-menh-than-va-cac-cung'
import cungSinhCung from './lessons/05-cung-sinh-cung'
import thuanNghichCanChi from './lessons/06-thuan-nghich-can-chi'
import cungSaoMenh from './lessons/07-cung-sao-menh'
import batQuai from './lessons/08-bat-quai'
import suHinhThanhCacSao from './lessons/09-su-hinh-thanh-cac-sao'
import banDo14Sao from './lessons/10-ban-do-14-sao'
import chanDung14Sao from './lessons/11-chan-dung-14-sao'
import quanHe14Sao from './lessons/12-quan-he-14-sao'
import mieuVuongDacHam from './lessons/13-mieu-vuong-dac-ham'
import trungTinhTheoCap from './lessons/14-trung-tinh-theo-cap'
import satTinhVaSaoGiai from './lessons/15-sat-tinh-va-sao-giai'
import baVongNangCao from './lessons/16-ba-vong-nang-cao'
import bonNguyenTacNguHanh from './lessons/17-bon-nguyen-tac-ngu-hanh'
import anSaoPhan1 from './lessons/18-an-sao-phan-1'
import anSaoPhan2 from './lessons/19-an-sao-phan-2'
import anSaoPhan3 from './lessons/20-an-sao-phan-3'
import trongSoVaDiem from './lessons/21-trong-so-va-diem'
import chamTronMotCung from './lessons/22-cham-tron-mot-cung'
import taiQuanDien from './lessons/23-tai-quan-dien'
import phucDiAch from './lessons/24-phuc-di-ach'
import lucThan from './lessons/25-luc-than'
import chinhTinhThuMenh from './lessons/26-chinh-tinh-thu-menh'
import menhSatPhaLiemTham from './lessons/27-menh-sat-pha-liem-tham'
import menhCoNguyetDongLuong from './lessons/28-menh-co-nguyet-dong-luong'
import menhCuNhat from './lessons/29-menh-cu-nhat'
import menhVoChinhDieu from './lessons/30-menh-vo-chinh-dieu'
import menhTrungTinh from './lessons/31-menh-trung-tinh'
import saoCungMenh from './lessons/32-sao-cung-menh'
import cungTaiDayDu from './lessons/33-cung-tai-day-du'
import cungQuanDayDu from './lessons/34-cung-quan-day-du'
import cungDienDayDu from './lessons/35-cung-dien-day-du'
import cungPhucDayDu from './lessons/36-cung-phuc-day-du'
import cungDiDayDu from './lessons/37-cung-di-day-du'
import cungAchDayDu from './lessons/38-cung-ach-day-du'
import cungNoDayDu from './lessons/39-cung-no-day-du'
import cungPhuMauDayDu from './lessons/40-cung-phu-mau-day-du'
import cungPhoiDayDu from './lessons/41-cung-phoi-day-du'
import cungTuDayDu from './lessons/42-cung-tu-day-du'
import cungBaoDayDu from './lessons/43-cung-bao-day-du'
import saoVaoHan from './lessons/44-sao-vao-han'
import cachCucTot from './lessons/45-cach-cuc-tot'
import bangCachCuc from './lessons/46-bang-cach-cuc'
import mauNguoiVanTinhHoaCaiKinhDuong from './lessons/47-mau-nguoi-van-tinh-hoa-cai-kinh-duong'
import cachKho from './lessons/48-cach-kho'
import cachNgheoVaHoa from './lessons/49-cach-ngheo-va-hoa'
import ngheNghiep from './lessons/50-nghe-nghiep'
import cachQuyChinhTinh from './lessons/51-cach-quy-chinh-tinh'
import cachQuyPhuTinh from './lessons/52-cach-quy-phu-tinh'
import saoVaBoPhanCoThe from './lessons/53-sao-va-bo-phan-co-the'
import docCauPhu from './lessons/54-doc-cau-phu'
import phuTuPhuVuTuong from './lessons/55-phu-tu-phu-vu-tuong'
import phuSatPhaLiemTham from './lessons/56-phu-sat-pha-liem-tham'
import phuDongLuongCuNhat from './lessons/57-phu-dong-luong-cu-nhat'
import phuVanTinhQuyTinh from './lessons/58-phu-van-tinh-quy-tinh'
import phuDaoHongKhocHinhRieu from './lessons/59-phu-dao-hong-khoc-hinh-rieu'
import phuSatTinhTuanTriet from './lessons/60-phu-sat-tinh-tuan-triet'
import daiHanGapMenh from './lessons/61-dai-han-gap-menh'
import motNamCanChi from './lessons/62-mot-nam-can-chi'
import saoLuuVaCung from './lessons/63-sao-luu-va-cung'
import cacLoaiHan from './lessons/64-cac-loai-han'
import tamTaiCuuDieu from './lessons/65-tam-tai-cuu-dieu'
import treNhoGioKy from './lessons/66-tre-nho-gio-ky'
import tamBuocLuan from './lessons/67-tam-buoc-luan'
import baBuocDau from './lessons/68-ba-buoc-dau'
import buoc4Den8 from './lessons/69-buoc-4-den-8'
import luanTronLaSo from './lessons/70-luan-tron-la-so'
import laSoTuPhuVuTuong from './lessons/71-la-so-tu-phu-vu-tuong'
import laSoMenhVoChinhDieu from './lessons/72-la-so-menh-vo-chinh-dieu'
import caiSo from './lessons/73-cai-so'
import dichDaoVaMinh from './lessons/74-dich-dao-va-minh'
import baMuoiNapAm from './lessons/75-ba-muoi-nap-am'
import bangTraTongHop from './lessons/76-bang-tra-tong-hop'

/* 11 phần, 76 bài */
export const CNTV_Q2_PARTS: Part[] = [
  {
    id: 'p1', no: 'Phần I', title: 'Nền tảng mở rộng',
    desc: 'Các phái, 12 cung, Bát Quái, quan hệ giữa cung với cung, giữa cung với sao và bản mệnh.',
    lessons: [tuQuyen1SangQuyen2, cacPhaiTuVi, muoiHaiCungMoRong, menhThanVaCacCung, cungSinhCung, thuanNghichCanChi, cungSaoMenh, batQuai],
  },
  {
    id: 'p2', no: 'Phần II', title: 'Sao ở mức sâu hơn',
    desc: 'Các sao hình thành ra sao, chân dung 14 chính tinh, trung tinh theo cặp, ba vòng sao.',
    lessons: [suHinhThanhCacSao, banDo14Sao, chanDung14Sao, quanHe14Sao, mieuVuongDacHam, trungTinhTheoCap, satTinhVaSaoGiai, baVongNangCao, bonNguyenTacNguHanh],
  },
  {
    id: 'p3', no: 'Phần III', title: 'Tự an sao',
    desc: 'Lập lá số bằng tay để hiểu từng sao đến từ đâu.',
    lessons: [anSaoPhan1, anSaoPhan2, anSaoPhan3],
  },
  {
    id: 'p4', no: 'Phần IV', title: 'Chấm điểm một cung',
    desc: 'Trọng số, bảng điểm và một ví dụ tính trọn vẹn.',
    lessons: [trongSoVaDiem, chamTronMotCung],
  },
  {
    id: 'p5', no: 'Phần V', title: 'Sao ở từng cung: học ý chính',
    desc: 'Ba bài ngắn để nắm khung trước khi tra chi tiết.',
    lessons: [taiQuanDien, phucDiAch, lucThan],
  },
  {
    id: 'p5b', no: 'Phần VI', title: 'Sao ở từng cung: đầy đủ',
    desc: 'Đủ mọi sao như trong sách, có bản đồ 14 chính tinh để bấm xem.',
    lessons: [chinhTinhThuMenh, menhSatPhaLiemTham, menhCoNguyetDongLuong, menhCuNhat, menhVoChinhDieu, menhTrungTinh, saoCungMenh, cungTaiDayDu, cungQuanDayDu, cungDienDayDu, cungPhucDayDu, cungDiDayDu, cungAchDayDu, cungNoDayDu, cungPhuMauDayDu, cungPhoiDayDu, cungTuDayDu, cungBaoDayDu, saoVaoHan],
  },
  {
    id: 'p6', no: 'Phần VII', title: 'Cách cục, mẫu người, nghề nghiệp',
    desc: 'Cách đẹp, cách khó, cách giải, chọn nghề, công danh, sức khỏe.',
    lessons: [cachCucTot, bangCachCuc, mauNguoiVanTinhHoaCaiKinhDuong, cachKho, cachNgheoVaHoa, ngheNghiep, cachQuyChinhTinh, cachQuyPhuTinh, saoVaBoPhanCoThe],
  },
  {
    id: 'p6b', no: 'Phần VIII', title: 'Câu phú',
    desc: 'Cách đọc câu phú cho đúng và khoảng 250 câu xếp theo sao để tra.',
    lessons: [docCauPhu, phuTuPhuVuTuong, phuSatPhaLiemTham, phuDongLuongCuNhat, phuVanTinhQuyTinh, phuDaoHongKhocHinhRieu, phuSatTinhTuanTriet],
  },
  {
    id: 'p7', no: 'Phần IX', title: 'Vận hạn',
    desc: 'Đại hạn, một năm, sao lưu, các loại hạn và lá số trẻ nhỏ.',
    lessons: [daiHanGapMenh, motNamCanChi, saoLuuVaCung, cacLoaiHan, tamTaiCuuDieu, treNhoGioKy],
  },
  {
    id: 'p8', no: 'Phần X', title: 'Luận trọn lá số',
    desc: 'Tám bước, một lá số thực hành và hai lá số có thật.',
    lessons: [tamBuocLuan, baBuocDau, buoc4Den8, luanTronLaSo, laSoTuPhuVuTuong, laSoMenhVoChinhDieu],
  },
  {
    id: 'p9', no: 'Phần XI', title: 'Cải số, Đạo và phụ lục',
    desc: 'Sống với lá số thế nào, và các bảng tra.',
    lessons: [caiSo, dichDaoVaMinh, baMuoiNapAm, bangTraTongHop],
  },
]
