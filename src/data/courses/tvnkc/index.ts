/* Khóa "Tử Vi cho người không chuyên": mục lục.
   Thêm, bớt hoặc đổi thứ tự bài: sửa danh sách lessons của từng phần. */
import type { Part } from '@/types/content'
import batDauTuDay from './lessons/01-bat-dau-tu-day'
import vanMenhCoThatKhong from './lessons/02-van-menh-co-that-khong'
import tamThucNhanQua from './lessons/03-tam-thuc-nhan-qua'
import xauDepThayDoiDuocKhong from './lessons/04-xau-dep-thay-doi-duoc-khong'
import cacCachXemVanMenh from './lessons/05-cac-cach-xem-van-menh'
import tuViLaGiCacPhai from './lessons/06-tu-vi-la-gi-cac-phai'
import tuViXemDuocGi from './lessons/07-tu-vi-xem-duoc-gi'
import dieuKienVaTruongHopKho from './lessons/08-dieu-kien-va-truong-hop-kho'
import anSaoLapLaSo from './lessons/09-an-sao-lap-la-so'
import docHieuLaSo from './lessons/10-doc-hieu-la-so'
import amDuongNguHanhCanChi from './lessons/11-am-duong-ngu-hanh-can-chi'
import muoiHaiCung from './lessons/12-muoi-hai-cung'
import thanCuTamPhuong from './lessons/13-than-cu-tam-phuong'
import muoiBonChinhTinh from './lessons/14-muoi-bon-chinh-tinh'
import chanDung14ChinhTinh from './lessons/15-chan-dung-14-chinh-tinh'
import namCachCuc from './lessons/16-nam-cach-cuc'
import trungTinhTuanTriet from './lessons/17-trung-tinh-tuan-triet'
import hieuDungVaiSaoHaySo from './lessons/18-hieu-dung-vai-sao-hay-so'
import baVongSao from './lessons/19-ba-vong-sao'
import nguyenTac14Buoc from './lessons/20-nguyen-tac-14-buoc'
import kiemTraLaSo from './lessons/21-kiem-tra-la-so'
import buoc26BanMenh from './lessons/22-buoc-2-6-ban-menh'
import buoc711XemCung from './lessons/23-buoc-7-11-xem-cung'
import menhVoChinhDieu from './lessons/24-menh-vo-chinh-dieu'
import chamDiemLaSo from './lessons/25-cham-diem-la-so'
import daiVan10Nam from './lessons/26-dai-van-10-nam'
import tieuVanSaoLuu from './lessons/27-tieu-van-sao-luu'
import xemChoTreNho from './lessons/28-xem-cho-tre-nho'
import conCaiNgheNghiepTienBac from './lessons/29-con-cai-nghe-nghiep-tien-bac'
import nganhNghePhuHop from './lessons/30-nganh-nghe-phu-hop'
import tinhDuyenPhucTatHan from './lessons/31-tinh-duyen-phuc-tat-han'
import traCuuVaThucHanh from './lessons/32-tra-cuu-va-thuc-hanh'
import soSanhCacSao from './lessons/33-so-sanh-cac-sao'
import phanLoaiPhuTinh from './lessons/34-phan-loai-phu-tinh'
import luanMau12Cung from './lessons/35-luan-mau-12-cung'
import luanMauVanHan from './lessons/36-luan-mau-van-han'
import triThuanCheMenh from './lessons/37-tri-thuan-che-menh'
import cungXauThiLamGi from './lessons/38-cung-xau-thi-lam-gi'
import giaiPhapCaiSoToanDien from './lessons/39-giai-phap-cai-so-toan-dien'
import thaLuc from './lessons/40-tha-luc'
import nhanDienGiaiPhapLua from './lessons/41-nhan-dien-giai-phap-lua'

export const TVNKC_PARTS: Part[] = [
  {
    id: 'p0', no: 'Mở đầu', title: 'Trước khi học', desc: 'Khóa này dành cho ai, vì sao nên tự xem được và học thế nào cho vào.',
    lessons: [batDauTuDay]
  },
  {
    id: 'p1', no: 'Phần I', title: 'Vận mệnh', desc: 'Vận mệnh có thật không, từ đâu mà có, có thay đổi được không?',
    lessons: [vanMenhCoThatKhong, tamThucNhanQua, xauDepThayDoiDuocKhong, cacCachXemVanMenh]
  },
  {
    id: 'p2', no: 'Phần II', title: 'Tử Vi là gì?', desc: 'Các phái, Tử Vi xem được gì, điều kiện để xem đúng.',
    lessons: [tuViLaGiCacPhai, tuViXemDuocGi, dieuKienVaTruongHopKho]
  },
  {
    id: 'p3', no: 'Phần III', title: 'Học xem nhanh lá số', desc: 'Phần cốt lõi: từ lập lá số, kiến thức nền, các bộ sao đến chấm điểm và xem vận hạn.',
    lessons: [
      anSaoLapLaSo, docHieuLaSo, amDuongNguHanhCanChi, muoiHaiCung, thanCuTamPhuong,
      muoiBonChinhTinh, chanDung14ChinhTinh, namCachCuc, trungTinhTuanTriet, hieuDungVaiSaoHaySo,
      baVongSao, nguyenTac14Buoc, kiemTraLaSo, buoc26BanMenh, buoc711XemCung,
      menhVoChinhDieu, chamDiemLaSo, daiVan10Nam, tieuVanSaoLuu, xemChoTreNho,
      conCaiNgheNghiepTienBac, nganhNghePhuHop, tinhDuyenPhucTatHan, traCuuVaThucHanh
    ]
  },
  {
    id: 'p4', no: 'Phần IV', title: 'Tính chất các sao', desc: 'So sánh, phân loại, rồi nghĩa đầy đủ của 14 chính tinh và 97 phụ tinh trong Từ điển sao.',
    lessons: [soSanhCacSao, phanLoaiPhuTinh],
    link: { href: '#/tra-cuu', i: 'dict', t: 'Mở Từ điển sao', x: 'Lọc theo nhóm, tính chất, ngũ hành; tìm không cần dấu.' }
  },
  {
    id: 'p5', no: 'Phần V', title: 'Ví dụ luận giải thực tế', desc: 'Áp toàn bộ quy trình vào một lá số cụ thể.',
    lessons: [luanMau12Cung, luanMauVanHan]
  },
  {
    id: 'p6', no: 'Phần VI', title: 'Giải pháp cải số toàn diện', desc: 'Biết mệnh rồi thì làm gì: tri – thuận – chế mệnh, và tránh bị lừa.',
    lessons: [triThuanCheMenh, cungXauThiLamGi, giaiPhapCaiSoToanDien, thaLuc, nhanDienGiaiPhapLua]
  }
]
