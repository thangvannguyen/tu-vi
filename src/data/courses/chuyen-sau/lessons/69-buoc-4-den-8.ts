import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'buoc-4-den-8',
  title: 'Bước 4 đến 8: từ cung Mệnh đến lời khuyên', sub: 'So tam hợp, đọc sao, xem hạn, rồi nói cho có tâm', i: 'steps', min: 14,
  goals: ['So tam hợp tuổi với tam hợp Mệnh, Thân.', 'Biết cung nào sinh cho cung nào.', 'Nói điều khó mà không làm người ta đau.'],
  blocks: [
    { t: 'h', x: 'Bước 4: Mệnh và Thân', i: 'c_menh' },
    { t: 'h3', x: 'Mình, người và việc làm' },
    { t: 'cards', cols: 3, items: [{ t: 'Tam hợp tuổi', i: 'user', tone: 'gold', x: 'Là **mình**, bản mệnh.' }, { t: 'Tam hợp cung Mệnh', i: 'users', tone: 'blue', x: 'Là **người khác**, xã hội.' }, { t: 'Tam hợp cung Thân', i: 'hand', tone: 'jade', x: 'Là **hành động**.' }] },
    { t: 'example', i: 'scale', title: 'Hai trường hợp', x: ['Tam hợp Mệnh khắc tam hợp tuổi, tuổi lại sinh cho tam hợp Thân: ra đời bị chèn ép, làm vất vả mà thiệt.', 'Sinh giờ dương, tam hợp Mệnh cùng hành tam hợp tuổi: nghĩ và làm thống nhất, đắc vòng Thái Tuế, mọi việc thuận.'] },
    { t: 'h3', x: 'Cung nhị hợp: ai lo cho ai?' },
    { t: 'p', x: 'Mệnh hay Thân ở **cung dương** thì được cung nhị hợp sinh cho. Ở **cung âm** thì mình phải lo cho cung ấy. Cách khác là so ngũ hành hai tam hợp, kết quả như nhau.' },
    { t: 'example', i: 'pen', title: 'Lá số sinh giờ Dậu, Mệnh ở Mão, Thân ở Dậu', x: ['Mệnh ở Mão nhị hợp với Ách ở Tuất. Hợi Mão Mùi là Mộc, sinh cho Dần Ngọ Tuất là Hỏa. Mão cũng là cung âm. Cả hai cách cùng ra: phải lo về bệnh của chính mình.', 'Thân ở Dậu, cung âm, nhị hợp Phụ Mẫu ở Thìn: chăm lo nhiều cho cha mẹ.'] },
    { t: 'h3', x: 'Trong tam hợp, cung nào sinh cung nào?' },
    { t: 'example', i: 'cycle', title: 'Mệnh ở Thân, Tài ở Tý, Quan ở Thìn', x: 'Thìn (Thổ) sinh Thân (Kim) sinh Tý (Thủy): **Quan sinh Mệnh, Mệnh sinh Tài**. Nhờ công việc mà đời sống ổn, và tiền do chính mình làm ra, không trông vào người khác.' },
    { t: 'h3', x: 'Rồi mới xét sao' },
    { t: 'ul', items: [
      '**Chính tinh chiếm khoảng 80%.** Lướt cả lá số: phần lớn sáng thì xem như ổn, phần lớn hãm và nhiều cung trống thì khó tốt.', 'Lý tưởng là **cung sinh sao, sao sinh mạng**: Vũ Khúc (Kim) ở cung Thổ cho mạng Thủy.', 'Cung sinh sao chỉ làm sao **mạnh lên**. Sao tốt thì tốt thêm, hung tinh hãm thì xấu thêm.',
      'Sao đi đúng bộ: văn với văn, võ với võ.', 'Tuần Triệt **không đảo nghĩa**: chỉ kéo tốt và xấu về mức trung bình.'
    ] },
    { t: 'fig', d: 'bars', o: { rows: [['Chính cung', 100, 'gold', '100%'], ['Cung chiếu', 80, 'jade', '80%'], ['Hai cung tam hợp', 60, 'blue', '60%'], ['Nhị hợp', 40, 'red', '40%'], ['Hai cung giáp', 30, 'red', '20–40%']], max: 100 }, title: 'Mức ảnh hưởng của từng cung', cap: 'Ở bảng chấm điểm, sách lại cho nhị hợp và giáp đều 20%. Không xem kỹ thì bỏ hai loại này.' },
    { t: 'h', x: 'Bước 5: các cung khác', i: 'grid' },
    { t: 'p', x: 'Thứ tự của tác giả: Mệnh, Thân, Phúc, Tài, Quan, Di, Điền, Ách trước. Nô, Phối, Tử, Phụ Mẫu, Bào sau. Làm y như với cung Mệnh.' },
    { t: 'example', i: 'c_tai', title: 'Mệnh ở Tuất, Tài ở Ngọ, Quan ở Dần', x: ['Dần (Mộc) sinh Ngọ (Hỏa) sinh Tuất (Thổ): **Quan sinh Tài sinh Mệnh**.', 'Có làm mới có tiền, không trúng số, không hưởng sẵn, và được hưởng đúng tiền mình làm.', 'Tài ở Ngọ nhị hợp Tử ở Mùi: tam hợp Mộc sinh tam hợp Hỏa, con cái góp cho tiền bạc của mình.'] },
    { t: 'h', x: 'Bước 6 và 7: đại hạn, rồi một năm', i: 'timeline' },
    { t: 'steps', items: [{ t: 'Đại hạn', x: 'Thiên thời 60%, Nhân hòa 30%, Địa lợi 10%. So bộ sao của hạn với bộ sao ở Mệnh.' }, { t: 'Can, Chi, nạp âm của năm', x: 'So với năm sinh.' }, { t: 'Lưu niên đại hạn và tiểu hạn', x: 'Kết quả và diễn biến.' }, { t: 'Chín sao lưu', x: 'Sáu sao xấu dồn vào cung nào thì mệt ở lĩnh vực ấy.' }] },
    { t: 'kv', items: [['Chi tiết về đại hạn', '[bài #](#/hoc/chuyen-sau/dai-han-gap-menh)'], ['Chi tiết về một năm', '[bài #](#/hoc/chuyen-sau/mot-nam-can-chi)'], ['Chi tiết về sao lưu', '[bài #](#/hoc/chuyen-sau/sao-luu-va-cung)']] },
    { t: 'h', x: 'Bước 8: giải pháp', i: 'heart' },
    { t: 'p', x: 'Tác giả luôn kèm cách cải thiện, vì xem mà không có lối ra thì xem làm gì? Người ta làm hay không là quyền của họ.' },
    { t: 'note', tone: 'heart', title: 'Nói điều xấu mới khó', x: 'Lời bạn nói ảnh hưởng đến tâm trạng người nghe. Hãy có tâm, thông cảm, chọn lời kỹ và luôn kèm một việc làm được. Đừng dùng Tử Vi để lừa tiền ai.' }
  ],
  remember: ['Tuổi là mình, Mệnh là người, Thân là việc làm.', 'Cung dương được cho, cung âm phải lo.', 'Chính tinh khoảng 80%.', 'Luôn kết bằng cách cải thiện.']
}

export default lesson
