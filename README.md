# Φ Atlas Triết học

Web đọc tra cứu **toàn bộ các nhánh triết học** — 289 chủ đề trong 16 nhánh lớn — với nội dung đã được tổng hợp sẵn cho từng chủ đề.

- Giao diện web tĩnh + API Python (FastAPI), chạy trong Docker.
- Cổng mặc định: **8787**.
- Mỗi chủ đề có nội dung đọc đầy đủ: khái quát, vấn đề cốt lõi, bản đồ câu hỏi theo góc nhìn, khái niệm then chốt, triết gia/tác giả, tác phẩm gợi ý, lộ trình đọc và chủ đề liên quan.
- Giao diện tập trung vào đọc: mục lục theo đề mục, điều hướng trước/sau, liên kết chủ đề liên quan.
- Tìm kiếm không dấu theo tên chủ đề, triết gia, khái niệm, tác phẩm.
- Có **Thư viện tác giả** (`#/library`) để tra cứu tác giả/tác phẩm/khái niệm.
- Dữ liệu được tách **mỗi nhánh một thư mục, mỗi chủ đề một thư mục con với `index.md`**, để dễ đọc và phát triển.
- Không cần API key, không gọi model bên ngoài.

## Chạy

```bash
cd philosophy-atlas
bash run
```

Mở **http://localhost:8787**.

Yêu cầu: Docker + Docker Compose.

### Lệnh hữu ích

```bash
bash run logs       # xem log
bash run status     # trạng thái container
bash run restart    # build lại + khởi động lại
bash run down       # dừng và xóa container
```

Đổi cổng:

```bash
PORT=8788 bash run
```

## Cấu trúc

```
philosophy-atlas/
├── app.py                          # FastAPI: catalogue, topic detail, health
├── data/
│   ├── 01-co-so-va-khoi-nguon/
│   │   ├── index.md                # giới thiệu nhánh + metadata
│   │   ├── tu-thoi-nguyen-so-den-cau-hoi-dau-tien/
│   │   │   └── index.md            # giới thiệu + nội dung chủ đề
│   │   └── ...
│   ├── 02-nhap-mon/
│   │   ├── index.md
│   │   ├── triet-hoc-la-gi/
│   │   │   └── index.md
│   │   ├── phuong-phap-triet-hoc/
│   │   │   └── index.md
│   │   └── ...
│   ├── ...
│   ├── 12-triet-hoc-tinh-yeu/
│   ├── ...
│   ├── 16-cac-chu-nghia/
│   └── _legacy-json/               # JSON gốc, chỉ giữ để tham khảo
├── static/
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── scripts/
│   └── json_to_markdown.py         # chuyển JSON cũ sang markdown
├── Dockerfile
├── docker-compose.yml
├── requirements.txt
└── run
```

## API

| Endpoint | Mô tả |
| --- | --- |
| `GET /api/catalogue` | Danh mục nhánh + metadata chủ đề (không kèm nội dung dài) |
| `GET /api/topics/{id}` | Chi tiết đầy đủ một chủ đề (gồm `content`) |
| `GET /api/health` | Trạng thái web |

Trang chủ tải catalogue nhẹ; khi mở một chủ đề, frontend gọi `/api/topics/{id}` để lấy nội dung.

## Thêm một nhánh / chủ đề mới

Mỗi nhánh là một thư mục trong `data/`. Mỗi chủ đề là một thư mục con
chứa file `index.md`.

### Thêm nhánh mới

Tạo thư mục `data/<số>-<id-nhánh>/` và file `index.md`:

```markdown
---
id: nhap-mon
order: 1
name: Nhập môn & Phương pháp
en: Foundations & Method
icon: ◈
---

Triết học là gì, các cách đặt câu hỏi, các phương pháp phân tích và những lối đi lớn của tư tưởng.
```

- `id`: định danh nhánh (không dấu, dùng cho URL).
- `order`: thứ tự nhánh (dùng để sắp xếp và tạo số `01`, `02`...).
- Phần sau `---` là phần giới thiệu nhánh, hiển thị ở trang nhánh.

### Thêm chủ đề mới

Tạo thư mục con `data/<nhánh>/<id-chủ-đề>/` và file `index.md`:

```markdown
---
id: chu-de-moi
order: 12
name: Chủ đề mới
en: New topic
summary: Tóm tắt 1–2 câu.
questions:
  - angle: Bản chất & định nghĩa
    q: Câu hỏi trọng tâm?
concepts:
  - Khái niệm 1
thinkers:
  - Triết gia 1
texts:
  - Tác giả — Tác phẩm
related:
  - id-chu-de-khac
---

## Khái quát

Nội dung markdown đầy đủ của chủ đề...
```

- Tên thư mục chính là `id` của chủ đề (dùng trong URL `#/topic/<id>`).
- Phần giữa hai dấu `---` là YAML frontmatter.
- Toàn bộ phần sau `---` là nội dung markdown (`content`).
- `order`: thứ tự chủ đề trong nhánh (dùng cho số `xx.yy` và nút trước/sau).
- `related`: danh sách `id` của các chủ đề liên quan.
- Các trường `questions`, `concepts`, `thinkers`, `texts`, `related` có thể bỏ trống.

Sau khi thêm/sửa, khởi động lại server để nạp lại dữ liệu:

```bash
bash run restart     # nếu chạy Docker
# hoặc Ctrl+C rồi chạy lại uvicorn nếu chạy local
```

> Vẫn tương thích với file phẳng `data/<nhánh>/<id>.md` cũ, nhưng khuyến nghị
> dùng cấu trúc thư mục `data/<nhánh>/<id>/index.md`.

### Chuyển từ JSON cũ

Dữ liệu JSON gốc vẫn được giữ trong `data/_legacy-json/`.
Nếu cần chuyển lại từ JSON (ví dụ sau khi khôi phục file vào `data/`):

```bash
python scripts/json_to_markdown.py
```

Script cần `pyyaml` (đã có trong `requirements.txt`) và sẽ chuyển các file
`data/*.json` vào `data/_legacy-json/`.
