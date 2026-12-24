# TUYÊN BỐ CÔNG VIỆC (STATEMENT OF WORK — SOW)

**Đơn vị thực hiện:** Nhóm 12 — TBK (`QL32-W`) — Khoa CNTT, ĐH Công nghệ TP.HCM (HUTECH)  
**Phiên bản:** `1.1` *(cập nhật dự toán thực tế & hiện trạng tới `01/12/2026`)* | **Ngày ban hành:** `01/12/2026`  
**Người trình bày:** **Đỗ Minh Trực** (Giám đốc dự án) — Jira: **TBK Scrum (`TS`)**

---

## BẢNG KIỂM SOÁT TÀI LIỆU (DOCUMENT CONTROL)

| Hạng mục | Thông tin chính thức | Hạng mục | Thông tin chính thức |
|---|---|---|---|
| **Tên dự án (Project Title)** | **Website quản lý đơn hàng sản xuất và tiến độ xưởng may tích hợp chatbot AI** | **Mã đề tài** | `QL32-W` (STT 94) |
| **Mã hồ sơ** | `D01 / SOW-QL32-W` | **Phiên bản / Trạng thái** | `v1.1` — Cập nhật tới `01/12/2026` |
| **Ngày bắt đầu** | **`17/11/2026`** | **Ngày kết thúc dự kiến** | **`11/01/2027`** *(56 ngày lịch — `40` ngày làm việc; nghỉ `01/01/2027`, bù `26/12/2026`)* |
| **Giám đốc dự án (PM)** | **Đỗ Minh Trực** | **Liên hệ PM** | ĐT: `[09xx.xxx.xxx]`<br>Email: `[email_pm@gmail.com]` |
| **Thông tin kinh phí (Budget)** | **Tổng dự toán BAC (gồm 10% dự phòng):** **`32.712.900 VNĐ`** *(Nhân công thực tế 03 SV: `28.640.000 VNĐ` cho `348` giờ @ `75k–90k/giờ` + Dự phòng 10%: `2.973.900 VNĐ`)* | **Chi phí mua ngoài thực chi (Out-of-pocket)** | **`1.099.000 VNĐ`** *(Render Web Starter + PostgreSQL Basic 2 tháng `670k` + Tên miền `.com` năm đầu `25k` + CommandCode API `104k` + Thực địa `300k`)* |

---

## TRANG 2 — THỜI GIAN VÀ NGUỒN LỰC

| Hạng mục | Thông tin chi tiết |
|---|---|
| **Tên khách hàng** | **Xưởng may TBK** *(Đơn vị khảo sát & UAT thực tế)* |
| **Người đại diện khách hàng** | `[Họ và tên Chủ xưởng / Quản lý xưởng]` |
| **Tên dự án** | Website quản lý đơn hàng sản xuất và tiến độ xưởng may tích hợp chatbot AI (`QL32-W`) |
| **Thời lượng thực hiện** | `56 ngày lịch` (`40 ngày làm việc` trên `08 Sprints`, part-time 4h/ngày) |
| **Ngày bắt đầu** | `17/11/2026` |
| **Ngày kết thúc** | `11/01/2027` |

### Bảng định mức hạng mục và dự toán chi phí
*(Áp dụng đơn giá lương thực tế thị trường IT TP.HCM 2025–2026 theo từng vai trò: Đỗ Minh Trực `90.000đ/h`, Trần Ngô Trung Kiên `80.000đ/h`, Phan Quốc Bảo `75.000đ/h` và chi phí mua ngoài thực tế — khớp 100% với [`Nhom12-TBK-WBS-Ke-Hoach-Chi-Phi-8-Sprints-QL32-W.xlsx`](Nhom12-TBK-WBS-Ke-Hoach-Chi-Phi-8-Sprints-QL32-W.xlsx) & [`MSProject-WBS-8-Sprints-QL32-W.xml`](MSProject-WBS-8-Sprints-QL32-W.xml)).*

| Mô tả hạng mục | Thời gian bàn giao (Ngày làm việc) | Chi phí ước tính (VNĐ) |
|---|:---:|---:|
| 1. GĐ 1 Khảo sát thực tế, nghiệp vụ, biểu mẫu & D01/SOW (`Sprint 1`) | 5 ngày (`36h`) | 3.070.000 |
| 2. GĐ 2 Phân tích hệ thống FR/NFR & Bộ 6 sơ đồ UML/DB (`Sprint 2`) | 5 ngày (`48h`) | 4.000.000 |
| 3. GĐ 3 Thiết kế Figma UI/UX & Kiến trúc BE/DB/AI (`Sprint 3`) | 5 ngày (`52h`) | 4.180.000 |
| 4. GĐ 4 Code theo vai trò FE/BE/FULL — GitHub GitFlow & Jira `TS` (`Sprint 4–6`) | 16 ngày (`152h`) | 12.664.000 |
| 5. GĐ 5 Testing (Manual + Auto Hộp trắng/Đen) & UAT ẩn danh PII (`Sprint 7`) | 4 ngày (`32h`) | 2.810.000 |
| 6. GĐ 6 Deploy (Tên miền `.com` `25k` + Render), Hồ sơ D01–D27 & Bảo vệ (`Sprint 8`) | 5 ngày (`28h`) | 3.015.000 |
| 7. Quỹ dự phòng rủi ro (`10% × 29.739.000 VNĐ`) | Xuyên suốt | 2.973.900 |
| **TỔNG CỘNG NGÂN SÁCH DỰ ÁN (BAC)** | **40 ngày làm việc** *(56 ngày lịch)* | **32.712.900 VNĐ** |

### Điều khoản thanh toán / Nghiệm thu theo giai đoạn (khớp 8 Sprints)

| Giai đoạn | Ngày hoàn thành | Mức dự toán trực tiếp |
|---|:---:|---:|
| Sprint 1 — Khảo sát thực tế & Duyệt Tôn chỉ (`M1`) | `23/11/2026` | 3.070.000 VNĐ |
| Sprint 2 — Phân tích & Bộ 6 sơ đồ UML/DB (`M2`) | `30/11/2026` | 4.000.000 VNĐ |
| Sprint 3 — Thiết kế Figma & Kiến trúc BE/AI (`M3`) | `07/12/2026` | 4.180.000 VNĐ |
| Sprint 4–6 — Code MVP + Mức Tốt (`Tag v0.1`, `v0.2` Giữa kỳ, `Code Freeze`) | `28/12/2026` | 12.664.000 VNĐ |
| Sprint 7 — Testing Manual/Auto & UAT Xưởng may TBK (`M7`) | `04/01/2027` | 2.810.000 VNĐ |
| Sprint 8 — Deploy Tên miền `.com` + Render, Hồ sơ D01–D27 & Bảo vệ (`Tag v1.0`) | `11/01/2027` | 3.015.000 VNĐ |

---

## TRANG 3 — TUYÊN BỐ CÔNG VIỆC

### 1. Các giả định
- Đại diện **Xưởng may TBK** phối hợp cung cấp thông tin quy trình thực tế tại bước khảo sát (Sprint 1), góp ý cuối các Sprint Review và cử người dùng thật tham gia kiểm thử chấp nhận (UAT) ở Sprint 7.
- Toàn bộ dữ liệu khảo sát và dữ liệu thử nghiệm từ xưởng (họ tên công nhân, số điện thoại, tên khách đặt may) phải được **ẩn danh thông tin cá nhân (PII)** trước khi nạp lên hệ thống demo công khai trên Render theo Luật Bảo vệ dữ liệu cá nhân 2025 (`91/2025/QH15`).
- Phía xưởng có sẵn thiết bị kết nối Internet (máy tính cho Kế hoạch/Giám đốc, điện thoại mở trình duyệt Web Responsive cho Tổ trưởng/Công nhân và màn hình TV Full HD 16:9 nếu trình chiếu Kiosk).
- Phạm vi thực hiện giữ chặt trong MVP + 03 hạng mục mức Tốt của đề `QL32-W`; không bao gồm quản lý kho/nguyên phụ liệu (BOM), QC phân tích mã lỗi/Pareto, IoT máy may, kế toán/BHXH, ứng dụng di động cài đặt riêng (Mobile Native), gửi Email/SMS thật hay tự huấn luyện mô hình học máy.

### 2. Quy trình quản lý thay đổi
- Mọi yêu cầu điều chỉnh hoặc bổ sung phạm vi so với Tuyên bố công việc này phải được lập thành Phiếu yêu cầu thay đổi (Change Request) nêu rõ nội dung, lý do và đánh giá tác động đến tiến độ (`17/11/2026 – 11/01/2027`: tối đa 56 ngày lịch / 40 ngày làm việc) cùng nguồn lực nhóm 03 thành viên.
- Thay đổi chỉ được triển khai sau khi **Hội đồng kiểm soát thay đổi (CCB)** gồm Giám đốc dự án / Tech Lead / QA (**Đỗ Minh Trực**), Backend / BA / QA (**Trần Ngô Trung Kiên**), Frontend / UI-UX (**Phan Quốc Bảo**) và đại diện Xưởng may TBK / Giảng viên hướng dẫn (**ThS. Nguyễn Hữu Trung**) phê duyệt; mọi thay đổi đã duyệt phải cập nhật đồng bộ vào `00-ke-hoach/THONG-TIN-NGHIEP-VU.md`, Jira (`TS`) và MS Project XML / Excel.
- Các yêu cầu vượt quá khung thời lượng `56 ngày` (`40 ngày làm việc`) sẽ được ghi nhận vào danh mục nâng cấp giai đoạn sau để bảo toàn mốc phát hành `v1.0` (`11/01/2027`).

### 3. Chi phí phát sinh liên quan đến quá trình triển khai
- **Chi phí dịch vụ bên thứ ba (Make-or-Buy — `1.099.000 VNĐ`):** Gồm Render Web Starter (`$7 × 2 tháng ≈ 360.000 VNĐ`), Render PostgreSQL Basic (`$6 × 2 tháng ≈ 310.000 VNĐ`), Tên miền `.com` ưu đãi năm đầu (`25.000 VNĐ`), gói API LLM **CommandCode Provider API** (`$4 ≈ 104.000 VNĐ`) và chi phí thực địa khảo sát/UAT (`300.000 VNĐ`), do nhóm thực hiện chi trả; khóa bí mật chỉ cấu hình qua biến môi trường trên máy local và Render, không đẩy lên GitHub.
- **Chi phí công lao động thực tế quy đổi (`28.640.000 VNĐ`):** Là giá trị tính theo đơn giá thị trường IT TP.HCM (`75.000–90.000 VNĐ/giờ`, tổng `348` giờ / `40` ngày làm việc) nhằm phục vụ bài toán quản lý chi phí, EVM và ROI của học phần MAN104; Xưởng may TBK **không phải thanh toán tiền mặt** trong khuôn khổ đồ án học phần.
- **Chi phí vận hành tại xưởng (nếu có):** Đường truyền Internet, điện năng và thiết bị đầu cuối phục vụ dùng thử UAT tại xưởng do đơn vị xưởng tự bố trí.

### 4. Thỏa thuận dịch vụ chuyên môn
- **Tiêu chuẩn bàn giao:** Hệ thống chạy thật trên tên miền `.com` HTTPS trỏ về Render, kèm tài liệu API Swagger/OpenAPI, CSDL quan hệ ≥ 8 bảng, bộ ≥ 30 câu hỏi kiểm thử Chatbot (công thức năng suất dẫn nguồn [VTI Solutions](https://vti-solutions.vn/cong-thuc-tinh-nang-suat-lao-dong/)), hướng dẫn cài đặt và video demo 5–7 phút.
- **Quyền sở hữu sản phẩm:** Mã nguồn và bộ tài liệu kỹ thuật thuộc quyền quản lý của Nhóm 12 TBK (`QL32-W`) phục vụ mục đích học tập và bảo vệ học phần MAN104 tại HUTECH; Xưởng may TBK được cấp quyền dùng thử miễn phí phục vụ UAT và đánh giá thực tế.
- **Bảo trì và nâng cấp sau bàn giao:** Trong vòng 02 tuần sau ngày kết thúc (`11/01/2027`), nhóm hỗ trợ xử lý lỗi kỹ thuật cơ bản trên bản demo; các nhu cầu nâng cấp chuyên sâu (tích hợp ERP sẵn có, tính tăng ca/BHXH, duy trì gói hạ tầng thương mại dài hạn) sẽ do hai bên thỏa thuận riêng ngoài phạm vi đồ án này.

---

## TRANG 4 — NGHIỆM THU VÀ PHÊ DUYỆT

Các bên dưới đây xác nhận đồng thuận hoàn toàn đối với phạm vi sản phẩm bàn giao, thời gian thực hiện, dự toán nguồn lực và các điều khoản nêu trong Tuyên bố công việc này.

Các điều khoản và điều kiện trong **Thỏa thuận dịch vụ chuyên môn** được áp dụng đầy đủ cho toàn bộ sản phẩm và dịch vụ cung cấp theo Tuyên bố công việc này.

**ĐỂ LÀM BẰNG CHỨNG**, đại diện có thẩm quyền của các bên đã cùng thống nhất ký tên xác nhận Tuyên bố công việc này.

| Đại diện Khách hàng (`Xưởng may TBK`) | Đại diện Bên cung cấp (`Nhóm 12 TBK — QL32-W`) |
|---|---|
| Họ và tên: `_______________________________` | Họ và tên: **Đỗ Minh Trực** |
| Chức danh: `_______________________________` | Chức danh: Giám đốc dự án (PM) |
| Chữ ký: `__________________________________` | Chữ ký: `__________________________________` |
| Ngày ký: `_________________________________` | Ngày ký: `_________________________________` |
