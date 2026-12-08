# Phát biểu bài toán

01/12/2026 · Nhóm 12 — TBK (`QL32-W`)

**Đề tài:** Website quản lý đơn hàng sản xuất và tiến độ xưởng may tích hợp chatbot AI (`QL32-W`). Nhóm 12 gồm 03 sinh viên CNTT, HUTECH; học phần Quản lý dự án CNTT (`MAN104`); thực hiện 08 Sprints trong **56 ngày lịch / 40 ngày làm việc** (`17/11/2026 – 11/01/2027`).

## 1. Hiện trạng

**Xưởng may TBK** (3 – 5 chuyền, 40 – 60 công nhân) đang quản lý đơn hàng, kế hoạch chuyền và sản lượng theo giờ hoàn toàn thủ công.

- Phòng Kế hoạch nhận đơn, ghi sổ/Excel rời rồi chia mã hàng xuống từng chuyền theo ngày và ca.
- Tổ trưởng ghi sản lượng lên bảng phấn hoặc sổ giấy; cuối ngày mới gom báo cáo, chưa tách rõ sản lượng đạt chuẩn với hàng lỗi và chưa khóa số liệu.
- Giám đốc muốn nắm tiến độ đơn hay đơn sắp trễ phải hỏi miệng từng tổ trưởng hoặc chờ cuối ngày.
- Cuối kỳ, quản lý nhập tay lại sổ sản lượng lên Excel để tính lương khoán; công nhân không tự xem được sản lượng và phiếu lương của mình.
- Mỗi tuần chạy 5 – 10 đơn trên 2 – 3 chuyền; tra tiến độ 1 đơn mất 15 – 30 phút; đơn trễ thường phát hiện sát hạn giao. *(Số liệu giả định ban đầu, thay bằng số liệu khảo sát thực tế ở Sprint 1).*

## 2. Hạn chế

Cách làm thủ công gây chậm tiến độ, sai lệch sản lượng – lương khoán và rủi ro bảo mật dữ liệu cá nhân.

- **Phát hiện đơn trễ muộn:** Không có số liệu theo giờ; đơn quá hạn giao hoặc chuyền hụt kế hoạch ngày chỉ phát hiện sát ngày giao.
- **Nhập sản lượng chậm, dễ sửa nhầm:** Ghi sổ giấy gây trễ cập nhật; số liệu không khóa sau khi chốt nên dễ sai lệch, tranh cãi.
- **Khó xử lý đơn hàng biến động:** Khách đổi số lượng, hạn giao hoặc hủy đơn lúc đang may dễ làm lệch kế hoạch và mất công thợ đã làm.
- **Mã hàng và kế hoạch rời rạc:** Thiếu danh mục mã hàng dùng chung (định mức, đơn giá) khi 1 mã chạy nhiều đơn, nhiều chuyền.
- **Thiếu báo cáo năng suất chuẩn hóa:** Chưa gom được giờ công thực tế (`số giờ × số công nhân`) và tách hàng đạt chuẩn để tính năng suất chuyền ([VTI Solutions](https://vti-solutions.vn/cong-thuc-tinh-nang-suat-lao-dong/)).
- **Lương khoán tốn công, kém minh bạch:** Nhập tay dễ nhầm đơn giá/lệch tổng chuyền; khó đảm bảo thông báo bảng kê lương rõ ràng theo Điều 95, 96 Bộ luật Lao động 2019.
- **Câu hỏi tiến độ, quy chế lặp lại:** Các vai liên tục hỏi miệng nhau về tiến độ đơn, quy tắc tính trễ, lương khoán; ngoài giờ không ai trả lời.
- **Dữ liệu cá nhân phân tán:** Danh sách công nhân, SĐT, phiếu lương gửi qua Zalo cá nhân, khó đáp ứng [Luật Bảo vệ dữ liệu cá nhân 2025](https://thuvienphapluat.vn/van-ban/Cong-nghe-thong-tin/Luat-Bao-ve-du-lieu-ca-nhan-2025-91-2025-QH15-625628.aspx) (91/2025/QH15).

## 3. Giải pháp: xây dựng ứng dụng

**Bài toán:** xây dựng website quản lý đơn hàng sản xuất và tiến độ xưởng may (`QL32-W`) tích hợp chatbot AI. Phòng Kế hoạch quản lý danh mục mã hàng, đơn hàng (kiểm soát biến động) và lập kế hoạch theo chuyền (ngày + ca); Tổ trưởng nhập sản lượng giờ cấp chuyền trên di động và phân bổ sản lượng công nhân cuối ca có chốt khóa; hệ thống tự tính tiến độ, phát cảnh báo lên Web/Dashboard TV, báo cáo năng suất, tính lương khoán; chatbot AI hỏi đáp và thao tác nghiệp vụ qua API (tool calling) 24/7.

| Hạn chế | Ứng dụng giải quyết bằng |
|---|---|
| 1. Phát hiện đơn trễ muộn | Tự tính % tiến độ theo giờ; cảnh báo quá hạn giao & hụt KH ngày đồng bộ trên Web, Dashboard TV (`1920×1080`, tự làm mới `30–60s`) và Chatbot |
| 2. Nhập SL chậm, dễ sửa nhầm | Web Responsive di động (`≥ 375px`) nhập bậc thang mã→đơn; cảnh báo chậm nhập SL giờ; chốt khóa (`409`), chỉ Admin mở khóa kèm lý do trước chốt lương |
| 3. Đơn hàng biến động | Đơn đang SX cấm xóa mã đã có SL; cho sửa hạn giao, SL mới `≥` SL đã may hoặc Hủy (bảo lưu SL tính lương) kèm lý do |
| 4. Mã hàng, kế hoạch rời rạc | Danh mục Mã hàng dùng chung (SKU, NS định mức, đơn giá); chia 1 mã hàng nhiều chuyền theo ngày + ca |
| 5. Thiếu báo cáo năng suất | Tách SL đạt chuẩn, SL lỗi tổng & số CN đứng chuyền; tự tính giờ công, NS chuyền/đơn & % định mức (`chuyền × ngày → tuần`) |
| 6. Lương khoán kém minh bạch | Phân bổ SL công nhân cuối ca khớp tổng chuyền; tự tính lương kỳ `Σ(đơn giá × SL đạt chuẩn)`; chốt kỳ khóa cứng; trang Cá nhân chỉ đọc cho công nhân |
| 7. Câu hỏi tiến độ lặp lại | Chatbot AI (CommandCode API) bám CSDL + SOP nội bộ; read-tools theo vai & 1 write-tool xác nhận cập nhật cảnh báo |
| 8. Dữ liệu cá nhân phân tán | Lưu tập trung CSDL `≥ 8` bảng, phân quyền RBAC chặt (TV dùng Kiosk Token chỉ đọc) và ẩn danh toàn bộ PII khi UAT |

**Người dùng:** phòng Kế hoạch, Tổ trưởng, Giám đốc, Công nhân (trang Cá nhân chỉ đọc), Quản trị hệ thống (Admin).

Tôn chỉ dự án và phát biểu phạm vi lập tại tài liệu riêng (`D01-ton-chi-du-an.md`, `01-dac-ta/05-pham-vi.md`); lịch bàn giao, chi phí và quản lý thay đổi nằm ở `SOW-tuyen-bo-cong-viec.md`.

## Nguồn tham khảo

Tra cứu ngày 28/11/2026.

- Đề bài học phần Quản lý dự án CNTT (`MAN104`) — Đề tài 94 / `QL32-W`, Khoa CNTT, HUTECH.
- [Công thức tính năng suất lao động – VTI Solutions](https://vti-solutions.vn/cong-thuc-tinh-nang-suat-lao-dong/)
- Bộ luật Lao động 2019, số 45/2019/QH14 (Điều 95, Điều 96 về bảng kê trả lương và trả lương theo sản phẩm).
- [Luật Bảo vệ dữ liệu cá nhân 2025, số 91/2025/QH15 – Thư viện Pháp luật](https://thuvienphapluat.vn/van-ban/Cong-nghe-thong-tin/Luat-Bao-ve-du-lieu-ca-nhan-2025-91-2025-QH15-625628.aspx)
- [Tài liệu tích hợp CommandCode Provider API – CommandCode](https://commandcode.ai/docs/provider)
