# Tử Vi Học Đường

Trang web học và tìm hiểu Tử Vi Đẩu Số: lộ trình khóa học, sơ đồ tương tác, công cụ tính, từ điển sao và thuật ngữ. Viết bằng React, TypeScript và Tailwind CSS v4.

Ba khóa, viết lại bằng lời mới và minh họa từ sách của tác giả Dương Tố Dung:

- **Tử Vi Nhập Môn: Tự đọc lá số của mình** (`tvnkc`, 41 bài)
- **Tử Vi Căn Bản: Hiểu sao và luận giải** (`cntv-q1`, 53 bài)
- **Tử Vi Chuyên Sâu: An sao và luận từng cung** (`cntv-q2`, 76 bài)

> ⚠️ Sách gốc ghi “Tài liệu lưu hành nội bộ”, và tác giả đề nghị không chia sẻ nội dung. Hãy xin phép tác giả trước khi đưa trang này lên mạng công khai.

## Chạy

Cần Node.js 20 trở lên.

```bash
npm install
npm run dev      # chạy thử tại http://localhost:5173
npm run build    # kiểm tra kiểu + đóng gói thành một file dist/index.html
npm run lint
```

`dist/index.html` mở trực tiếp bằng trình duyệt được, không cần server hay Internet.

### Đưa lên GitHub Pages

Trang chạy từ nhánh `gh-pages`, chỉ chứa bản build. Sau khi `npm run build`:

```bash
npx gh-pages -d dist --nojekyll
```

Tiến độ học, giao diện sáng/tối và cỡ chữ lưu trong `localStorage`, khóa bắt đầu bằng `tvhd.`.

## Cấu trúc `src`

```
App.tsx, main.tsx     Điểm vào và bảng đường dẫn (HashRouter)
index.css             Bảng màu và cấu hình Tailwind
types/content.ts      Kiểu của khối bài học, bài, khóa học, tùy chọn sơ đồ
domain/               Luật Tử Vi: hàm thuần, không dính giao diện
  an-sao, ngu-hanh, dia-chi, can-chi, la-so, van-han, cham-diem, doi-gio, pham-gio
data/                 Nội dung: sao, thuật ngữ, công cụ, trang giới thiệu
  courses/            Danh mục khóa; mỗi khóa một thư mục, mỗi bài một file
figures/              Sơ đồ và công cụ, mỗi cái một component
  diagrams/           Hình minh họa
  interactive/        Sơ đồ bấm được
  tools/              Công cụ tính
  ui/                 Thành phần dùng chung: lá số (Board), ô nhập, khung thông tin
components/           Khung trang, icon, hiển thị bài học, shadcn/ui
lib/                  localStorage, sáng/tối, truy vấn khóa học, xử lý chữ
pages/                Mỗi trang một file
```

## Các trang

| Đường dẫn | Nội dung |
|---|---|
| `#/` | Trang chủ |
| `#/gioi-thieu` | Tử Vi là gì? |
| `#/khoa-hoc` · `#/khoa-hoc/<khóa>` | Danh sách khóa học · trang một khóa |
| `#/hoc/<khóa>/<bài>` | Bài học |
| `#/doc/<khóa>` · `#/doc/<khóa>/<bài>` | Đọc sách, phủ kín cửa sổ trình duyệt: mở lại chỗ đang đọc · mở một bài |
| `#/tra-cuu` · `#/tra-cuu/<sao>` | Từ điển sao |
| `#/cong-cu` · `#/cong-cu/<id>` | Công cụ tính (16 công cụ) |
| `#/thuat-ngu` | Thuật ngữ |

## Chế độ đọc sách

Mở bằng nút “Đọc như sách” ở trang khóa học, trang bài hoặc bìa sách. Màn hình rộng hiện hai trang, màn hình hẹp một trang. Trang đọc phủ kín cửa sổ trình duyệt; toàn màn hình chỉ bật khi bấm nút.

- Lật trang: kéo hoặc bấm mép ngoài trang giấy, phím ← →, dấu cách, lăn chuột, vuốt, hoặc chạm mép trái/phải. `Home`/`End` tới đầu/cuối bài, `F` bật tắt toàn màn hình, `Esc` thoát.
- Lật quá trang cuối thì bài được đánh dấu đã học và mở bài sau. Chỗ đang đọc của mỗi cuốn được nhớ riêng.
- Nội dung dùng chung với bài học, không cần soạn riêng. Việc chia trang và thao tác lật nằm ở `components/book/BookPages.tsx`, tờ giấy đang lật (nếp gấp, bóng) ở `components/book/page-fold.ts`, kiểu chữ trang sách ở lớp `.book` trong `index.css`.
- Điện thoại dàn riêng (lớp `.book-phone`): chữ nhỏ hơn một bậc, tên mục và lời giải liền dòng, hình lớn nhường chỗ cho chữ phía sau. Thanh công cụ tự ẩn, chạm giữa trang để gọi lại.
- iPhone không cho trang web bật toàn màn hình thật; trang đọc vẫn phủ kín cửa sổ trình duyệt.

## Thêm nội dung

Gõ sai tên icon, tên sơ đồ hoặc tùy chọn thì `npm run build` sẽ báo lỗi ngay.

**Bài học:** tạo file trong `data/courses/<khóa>/lessons/` rồi thêm vào `index.ts` của khóa.

```ts
import type { Lesson } from '@/types/content'

const lesson: Lesson = {
  id: 'ten-bai',               // dùng trong đường dẫn và lưu tiến độ: đừng đổi về sau
  title: 'Tiêu đề', sub: 'Phụ đề', i: 'star', min: 8,
  goals: ['Mục tiêu'],
  blocks: [{ t: 'p', x: 'Đoạn văn' }],
  remember: ['Ý cần nhớ'],
}

export default lesson
```

Các loại khối (`t`) và trường của chúng: xem `Block` trong `types/content.ts`.

Định dạng chữ trong bài:

- `**đậm**`, `*nghiêng*`, `==tô sáng==`
- `[[Thuật ngữ]]` hoặc `[[Thuật ngữ|chữ hiển thị]]`: hiện giải thích khi rê chuột hoặc chạm
- `[chữ](#/tra-cuu/tu-vi)`: liên kết
- `[bài #](#/hoc/tvnkc/ten-bai)`: liên kết tới bài, `#` tự thành số thứ tự

**Khóa học:** thêm mục vào `data/courses/catalog.ts`, tạo thư mục nội dung theo mẫu `tvnkc/`, rồi khai báo trong `COURSE_PARTS` ở `data/courses/index.ts`.

**Sơ đồ:** khai báo tùy chọn trong `FigureOptions` (`types/content.ts`), viết component trong `figures/`, thêm một dòng vào `figures/index.tsx`. Bài học gọi bằng `{ t: 'fig', d: 'tenSoDo', o: {...} }`.

**Công cụ:** làm như sơ đồ, rồi thêm mục vào `data/tools.ts`.

**Icon:** thêm hình vào `components/icons/paths.tsx` (lưới 24×24, nét 1.6; `{...ac}` là mảng nhấn, `{...f}` là tô đặc).

## Giao diện "Tía & Hòe"

Bố cục lấy từ tờ lá số in: ô kẻ, đường mực, mảng màu phẳng, góc gần như vuông. Đầu trang chủ là cảnh Khuê Văn Các dưới trời sao, vẽ bằng canvas (`home/NightSky.tsx`), mỗi mục bên dưới là một file trong `components/home`, bìa ba quyển vẽ ở `book/cover-art.tsx`.

- **Màu** khai báo ở đầu `src/index.css`, bản tối trong `.dark`. Tía (`primary`, `panel`) là chủ đạo, vàng hoa hòe (`sun`) cho nút chính và mục đang chọn. `bad` chỉ dùng cho nghĩa xấu/sai, `jade` cho tốt/đúng. Chữ trên mảng màu ngũ hành dùng `on-color`.
- **Chữ:** tiêu đề dùng Phudu (`font-heading`, tự hiện chữ hoa), nội dung dùng Be Vietnam Pro, chế độ đọc sách dùng Literata (`font-book`).
- **Phân tách** bằng đường kẻ (`border-rule` đậm, `border-b` nhạt) và khoảng trắng. Tránh thẻ bo góc, bóng đổ, chuyển màu, nhãn viên thuốc.
- Chỉ dùng icon trong `components/icons`, không dùng emoji.
- Vùng bấm trên điện thoại cao khoảng 44px. Trong bài học, thanh dưới đáy là mục lục và nút chuyển bài.
