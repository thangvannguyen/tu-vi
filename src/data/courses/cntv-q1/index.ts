/* Nội dung khóa Cẩm nang tự học xem Tử Vi – Quyển 1, xếp theo phần */
import type { Part } from '@/types/content'
import tuViLaGi from './lessons/01-tu-vi-la-gi'
import truocKhiHoc from './lessons/02-truoc-khi-hoc'
import namMucSinhKhac from './lessons/03-nam-muc-sinh-khac'
import muoiHaiCungTamHop from './lessons/04-muoi-hai-cung-tam-hop'
import thanCuGioSinh from './lessons/05-than-cu-gio-sinh'
import nguyenTacThuatNgu from './lessons/06-nguyen-tac-thuat-ngu'
import banDoChinhTinh from './lessons/07-ban-do-chinh-tinh'
import tuViThienPhu from './lessons/08-tu-vi-thien-phu'
import vuKhucThienTuong from './lessons/09-vu-khuc-thien-tuong'
import thienCoThaiAm from './lessons/10-thien-co-thai-am'
import thienDongThienLuong from './lessons/11-thien-dong-thien-luong'
import thatSatPhaQuan from './lessons/12-that-sat-pha-quan'
import liemTrinhThamLang from './lessons/13-liem-trinh-tham-lang'
import cuMonThaiDuong from './lessons/14-cu-mon-thai-duong'
import phuTinhLon from './lessons/15-phu-tinh-lon'
import phuTinhNho from './lessons/16-phu-tinh-nho'
import lucSatDayDu from './lessons/17-luc-sat-day-du'
import tuHoaLocTonDayDu from './lessons/18-tu-hoa-loc-ton-day-du'
import tuanTrietKhongMaHinh from './lessons/19-tuan-triet-khong-ma-hinh'
import quyTinhVanTinh from './lessons/20-quy-tinh-van-tinh'
import phucTinhDayDu from './lessons/21-phuc-tinh-day-du'
import daoHongLongPhuong from './lessons/22-dao-hong-long-phuong'
import baiTinhAmTinh from './lessons/23-bai-tinh-am-tinh'
import vongThaiTueDayDu from './lessons/24-vong-thai-tue-day-du'
import vongBacSiDayDu from './lessons/25-vong-bac-si-day-du'
import vongTrangSinhDayDu from './lessons/26-vong-trang-sinh-day-du'
import soSanhSao from './lessons/27-so-sanh-sao'
import cachCucNen from './lessons/28-cach-cuc-nen'
import cuCoMaoDau from './lessons/29-cu-co-mao-dau'
import nhatNguyetThamVuTuTham from './lessons/30-nhat-nguyet-tham-vu-tu-tham'
import voChinhDieuTuanTriet from './lessons/31-vo-chinh-dieu-tuan-triet'
import khongKiepThienKhong from './lessons/32-khong-kiep-thien-khong'
import menhTuanThanTriet from './lessons/33-menh-tuan-than-triet'
import thienKhongThuMenh from './lessons/34-thien-khong-thu-menh'
import dichMaTangHoDaoHong from './lessons/35-dich-ma-tang-ho-dao-hong'
import mauNguoiTangHo from './lessons/36-mau-nguoi-tang-ho'
import mauNguoiDaoHong from './lessons/37-mau-nguoi-dao-hong'
import thamVuDongHanh from './lessons/38-tham-vu-dong-hanh'
import tuThamMaoDau from './lessons/39-tu-tham-mao-dau'
import buoc1Den6 from './lessons/40-buoc-1-den-6'
import buoc7Den11 from './lessons/41-buoc-7-den-11'
import daiHan from './lessons/42-dai-han'
import tieuHanSaoLuu from './lessons/43-tieu-han-sao-luu'
import luanMau from './lessons/44-luan-mau'
import laSo1 from './lessons/45-la-so-1'
import laSo2 from './lessons/46-la-so-2'
import laSo3 from './lessons/47-la-so-3'
import laSo4 from './lessons/48-la-so-4'
import laSo5 from './lessons/49-la-so-5'
import triThuanChe from './lessons/50-tri-thuan-che'
import cungXauLamGi from './lessons/51-cung-xau-lam-gi'
import ketLuanQuyen1 from './lessons/52-ket-luan-quyen-1'
import phuLucHoaGiap from './lessons/53-phu-luc-hoa-giap'

/* 6 phần, 53 bài */
export const CNTV_Q1_PARTS: Part[] = [
  {
    id: 'p1', no: 'Phần I', title: 'Nền tảng',
    desc: 'Tử Vi là gì, cần biết gì trước, ngũ hành, 12 cung, Thân và giờ sinh.',
    lessons: [tuViLaGi, truocKhiHoc, namMucSinhKhac, muoiHaiCungTamHop, thanCuGioSinh, nguyenTacThuatNgu],
  },
  {
    id: 'p2', no: 'Phần II', title: 'Các sao',
    desc: '14 chính tinh theo cặp, rồi đủ các phụ tinh theo nhóm và ba vòng sao.',
    lessons: [banDoChinhTinh, tuViThienPhu, vuKhucThienTuong, thienCoThaiAm, thienDongThienLuong, thatSatPhaQuan, liemTrinhThamLang, cuMonThaiDuong, phuTinhLon, phuTinhNho, lucSatDayDu, tuHoaLocTonDayDu, tuanTrietKhongMaHinh, quyTinhVanTinh, phucTinhDayDu, daoHongLongPhuong, baiTinhAmTinh, vongThaiTueDayDu, vongBacSiDayDu, vongTrangSinhDayDu, soSanhSao],
  },
  {
    id: 'p3', no: 'Phần III', title: 'Cách cục và mẫu người',
    desc: 'Các bộ chính tinh, vô chính diệu, Không Kiếp và những mẫu người hay gặp.',
    lessons: [cachCucNen, cuCoMaoDau, nhatNguyetThamVuTuTham, voChinhDieuTuanTriet, khongKiepThienKhong, menhTuanThanTriet, thienKhongThuMenh, dichMaTangHoDaoHong, mauNguoiTangHo, mauNguoiDaoHong, thamVuDongHanh, tuThamMaoDau],
  },
  {
    id: 'p4', no: 'Phần IV', title: '14 bước luận giải',
    desc: 'Từ kiểm tra lá số đến đại hạn, tiểu hạn, sao lưu và lời khuyên.',
    lessons: [buoc1Den6, buoc7Den11, daiHan, tieuHanSaoLuu],
  },
  {
    id: 'p5', no: 'Phần V', title: 'Luận lá số',
    desc: 'Một lá số giả định để tập, rồi năm lá số thật có đối chiếu với đời thật.',
    lessons: [luanMau, laSo1, laSo2, laSo3, laSo4, laSo5],
  },
  {
    id: 'p6', no: 'Phần VI', title: 'Tri mệnh, Thuận mệnh, Chế mệnh',
    desc: 'Cung xấu thì làm gì, lời kết và bảng tra bản mệnh.',
    lessons: [triThuanChe, cungXauLamGi, ketLuanQuyen1, phuLucHoaGiap],
  },
]
