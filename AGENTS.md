---
description: Quy tắc bắt buộc khi viết, mở rộng hoặc chỉnh sửa nội dung các file Markdown trong repo Philosophy Atlas.
---

# Quy tắc làm việc — Philosophy Atlas

File này là rule chính thức của repository Philosophy Atlas. Mọi agent khi tạo mới, viết lại hoặc chỉnh sửa nội dung các file Markdown (đặc biệt các file chủ đề và giới thiệu nhánh trong `data/`) **phải tuân thủ nghiêm ngặt** toàn bộ quy tắc dưới đây.

## QUY TẮC VIẾT TÀI LIỆU MARKDOWN (BẮT BUỘC TUÂN THỦ)

1. **Độ sâu và tính toàn diện (Exhaustive Detail):**
   - Mọi file Markdown tạo ra phải là tài liệu hoàn chỉnh, chuyên sâu, sẵn sàng đưa vào sử dụng ngay mà không cần chỉnh sửa hay bổ sung thêm.
   - Giải thích cặn kẽ mọi khái niệm, quy trình, lý do (tại sao) và cách thực hiện (như thế nào). Luôn kèm theo ví dụ minh họa cụ thể cho từng luận điểm.

2. **Chống viết tắt và lười biếng (Strict No-Placeholder Policy):**
   - TUYỆT ĐỐI KHÔNG tóm tắt, không lược bỏ nội dung để tiết kiệm độ dài.
   - CẤM sử dụng các cụm từ né tránh như: *"tương tự cho các phần còn lại"*, *"v.v."*, *"..."*, *"[bổ sung sau]"*, hoặc để trống các mục. Mọi phần đều phải được viết đầy đủ 100%.

3. **Cấu trúc và Định dạng:**
   - Chia nhỏ nội dung hợp lý bằng hệ thống tiêu đề phân cấp rõ ràng (`#`, `##`, `###`, `####`).
   - Sử dụng linh hoạt bảng biểu (Markdown tables) để so sánh/tổng hợp, danh sách đánh số cho quy trình, và khối trích dẫn (`>`) cho các lưu ý quan trọng.
   - Mỗi đề mục lớn (`##`) cần được triển khai sâu, phân tích đa chiều, tránh viết gạch đầu dòng cụt ngủn.

4. **Xử lý giới hạn độ dài:**
   - Nếu nội dung quá lớn vượt quá giới hạn xuất ra trong một lần (output token limit), hãy viết trọn vẹn và sâu nhất có thể phần đầu, sau đó dừng lại ở cuối một mục hoàn chỉnh và hỏi tôi để tiếp tục viết phần tiếp theo với cùng độ chi tiết đó.

---

## Chuẩn kỹ thuật của Philosophy Atlas (Áp dụng song song)

Khi áp dụng các quy tắc viết Markdown ở trên cho các file trong `data/<số>-<id-nhánh>/index.md` và `data/<số>-<id-nhánh>/<id-chủ-đề>/index.md`, luôn đảm bảo tính tương thích với ứng dụng (`app.py` và `static/app.js`):

1. **YAML Frontmatter hợp lệ:**
   - File nhánh (`data/<số>-<id-nhánh>/index.md`) gồm: `id`, `order`, `name`, `en`, `icon`; phần thân phía dưới là đoạn giới thiệu nhánh.
   - File chủ đề (`data/<số>-<id-nhánh>/<id-chủ-đề>/index.md`) gồm đầy đủ các trường:
     - `id` (trùng đúng tên thư mục chứa `index.md`)
     - `order` (số nguyên tăng dần không trùng trong cùng nhánh)
     - `name`, `en`, `summary`
     - `questions`: danh sách `{angle, q}` phủ đủ 6 góc nhìn chuẩn (`Bản chất & định nghĩa`, `Nguồn gốc & lịch sử`, `Các lập trường`, `Phản biện & giới hạn`, `Liên hệ & so sánh`, `Vận dụng & hiện sinh`)
     - `concepts`, `thinkers`, `texts` (định dạng `Tác giả — Tác phẩm` để **Thư viện tác giả** nhận diện chính xác)
     - `related`: danh sách `id` chủ đề **đang thực sự tồn tại** trong `data/`
   - Mọi chuỗi YAML chứa dấu hai chấm kèm khoảng trắng (`: `) hoặc ký tự đặc biệt phải được bọc trong dấu nháy đơn hoặc nháy kép để `yaml.safe_load` không báo lỗi.

2. **Hệ thống đề mục chuẩn của một chủ đề (`content`):**
   - Duy trì đầy đủ các đề mục chính để Mục lục (`buildToc`) và trải nghiệm đọc thống nhất trên toàn bản đồ:
     - `## Khái quát`
     - `## Vấn đề cốt lõi`
     - `## Bản đồ câu hỏi` (triển khai sâu cả 6 `###` góc nhìn, kèm phân tích và ví dụ cụ thể thay vì câu khuôn mẫu)
     - `## Khái niệm then chốt` (định nghĩa cặn kẽ từng khái niệm, nguồn gốc, vai trò tranh luận và ví dụ minh họa; tuyệt đối không dùng dòng giữ chỗ chung chung)
     - `## Triết gia / tác giả tiêu biểu` (trình bày rõ lập trường, đóng góp chính và điểm bất đồng giữa từng tác giả, nên kèm bảng so sánh tổng hợp)
     - `## Tác phẩm / nguồn gợi ý` (giải thích cụ thể từng tác phẩm bàn gì, vì sao nên đọc và nên đọc từ phần nào)
     - `## Lộ trình đọc gợi ý` (quy trình từng bước cụ thể bằng danh sách đánh số)
     - `## Điều cần ghi nhớ` (tổng hợp chiều sâu, có thể dùng khối trích dẫn `>` cho nhận định cốt lõi)
     - `## Chủ đề liên quan trong bản đồ` (nêu rõ mối liên kết giữa chủ đề hiện tại với từng chủ đề liên quan, không chỉ liệt kê tên suông)
   - Lưu ý: `static/app.js` render Markdown chuẩn (heading `#`..`######`, bảng Markdown, danh sách có/không thứ tự, blockquote `>`, code block, in đậm/in nghiêng, đường kẻ ngang `---`). Không viết bảng gộp trên một dòng; mỗi hàng bảng nằm trên một dòng riêng.

3. **Kiểm tra sau khi tạo hoặc sửa nội dung:**
   - Kiểm tra parse YAML toàn bộ các file vừa sửa bằng Python (`yaml.safe_load`), kiểm tra trùng `id`/`order` và kiểm tra mọi `related` đều tồn tại.
   - Nếu server Docker đang chạy, khởi động lại (`docker compose restart`) để nạp dữ liệu mới và kiểm tra lại API `/api/health` và `/api/topics/{id}`.
