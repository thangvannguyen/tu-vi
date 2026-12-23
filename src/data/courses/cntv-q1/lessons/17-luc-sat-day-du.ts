import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'luc-sat-day-du',
  title: 'Lục sát tinh: tra đầy đủ', sub: 'Không Kiếp, Kình Dương, Đà La, Hỏa Linh', i: 'alert', min: 20,
  goals: ['Tra được từng sát tinh ở mọi cung.', 'Nhớ sao nào đắc thì có ích.', 'Biết chính tinh nào quản được chúng.'],
  blocks: [
    { t: 'lead', x: 'Sáu sao này gây lo nhiều nhất cho người mới học. Hãy đọc theo thứ tự: chúng đang **đắc hay hãm**, có **đủ cặp** không, rồi có gì **cứu giải** không.' },
    { t: 'table', head: ['Cặp', 'Đắc ở', 'Chính tinh quản được'], rows: [['Địa Không, Địa Kiếp', 'Dần Thân Tỵ Hợi, tốt nhất ở Tỵ', 'Phá Quân'], ['Kình Dương, Đà La', 'Thìn Tuất Sửu Mùi', 'Thất Sát, Phá Quân'], ['Hỏa Tinh, Linh Tinh', 'Dần Mão Thìn Tỵ Ngọ', 'Tham Lang']] },
    { t: 'note', tone: 'key', title: 'Không Kiếp ở Tỵ và Hợi', x: 'Ở hai cung này Không và Kiếp luôn **đồng cung**, nên sức mạnh gấp đôi so với khi chúng xung chiếu nhau ở Dần, Thân. Ở Tỵ là tốt nhất vì sao và cung cùng hành Hỏa.' },
    { t: 'h', x: 'Địa Không, Địa Kiếp', i: 'alert' },
    { t: 'saoNm', star: 'Địa Không' },
    { t: 'h', x: 'Kình Dương', i: 'kim' },
    { t: 'saoNm', star: 'Kình Dương' },
    { t: 'h', x: 'Đà La', i: 'hourglass' },
    { t: 'saoNm', star: 'Đà La' },
    { t: 'h', x: 'Hỏa Tinh, Linh Tinh', i: 'hoa' },
    { t: 'saoNm', star: 'Hỏa Tinh' }
  ],
  remember: ['Đủ cặp mới mạnh, lẻ thì nhẹ.', 'Không Kiếp nặng nhất, rồi Kình Đà, rồi Hỏa Linh.', 'Đắc thì phát trong khó khăn, nhưng khó bền.', 'Gặp Tuần, Triệt thì bớt phá.']
}

export default lesson
