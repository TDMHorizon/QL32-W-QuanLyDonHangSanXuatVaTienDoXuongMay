# BÁO CÁO QUẢN LÝ GIÁ TRỊ THU ĐƯỢC (EVM) — DỰ ÁN QL32-W

> **Đề tài:** Website quản lý đơn hàng sản xuất và tiến độ xưởng may tích hợp Chatbot AI (`QL32-W` — Nhóm 12 TBK)  
> **Đơn vị thực tế:** Xưởng may TBK | **GVHD:** ThS. Nguyễn Hữu Trung (HUTECH — MAN104)  
> **Mốc báo cáo (Status Date):** Đầu ngày **Thứ Ba `08/12/2026`** *(Ngày làm việc `15/40` — chuẩn bị trình bày Thứ Ba `15/12/2026`)*  
> **Nguồn số liệu:** 100% bám đúng cơ tuyến đã nộp và bằng chứng thực tế trong [Nhom12-TBK-WBS-Ke-Hoach-Chi-Phi-8-Sprints-QL32-W.xlsx](Nhom12-TBK-WBS-Ke-Hoach-Chi-Phi-8-Sprints-QL32-W.xlsx) & [MSProject-WBS-8-Sprints-QL32-W.xml](MSProject-WBS-8-Sprints-QL32-W.xml) — **tuyệt đối không sử dụng số ảo**.

---

## 1. Cơ tuyến kế hoạch đã nộp & Biểu đồ Gantt (Chuẩn Slide 35)

- **Khung thời gian cơ tuyến:** `17/11/2026` – `11/01/2027` (**`40` ngày làm việc / `56` ngày lịch**; nghỉ Tết Dương lịch `01/01/2027`, làm bù Thứ Bảy `26/12/2026`).
- **Ngân sách cơ tuyến trực tiếp (`BAC` — Cost Baseline chuẩn PMBOK):** **`29.739.000 VNĐ`** (`28.640.000 VNĐ` nhân công `348h` theo đơn giá thị trường `75k–90k/h` + `1.099.000 VNĐ` mua ngoài thực chi gồm tên miền `.com` `25.000đ`).
- **Quỹ dự phòng rủi ro 10% (tách riêng ngoài BAC):** **`2.973.900 VNĐ`** → **Tổng ngân sách dự án phê duyệt (`Project Budget`):** **`32.712.900 VNĐ`**.

| CV (Sprint) | Trước | Thời gian | Số ngày LV | Giờ công | Chi phí/ngày TB (VNĐ) | Tổng BAC (VNĐ) |
|---|:---:|:---:|:---:|:---:|---:|---:|
| **Sprint 1** — 1. Khảo sát | — | 17/11/2026 – 23/11/2026 | 5 | 36h | 614.000 | 3.070.000 |
| **Sprint 2** — 2. Phân tích | S1 | 24/11/2026 – 30/11/2026 | 5 | 48h | 800.000 | 4.000.000 |
| **Sprint 3** — 3. Thiết kế | S2 | 01/12/2026 – 07/12/2026 | 5 | 52h | 836.000 | 4.180.000 |
| **Sprint 4** — 4. Code (Phần 1) | S3 | 08/12/2026 – 14/12/2026 | 5 | 44h | 732.000 | 3.660.000 |
| **Sprint 5** — 4. Code (Phần 2) | S4 | 15/12/2026 – 21/12/2026 | 5 | 52h | 862.400 | 4.312.000 |
| **Sprint 6** — 4. Code (Phần 3) | S5 | 22/12/2026 – 28/12/2026 | 6 | 56h | 782.000 | 4.692.000 |
| **Sprint 7** — 5. Testing & UAT | S6 | 29/12/2026 – 04/01/2027 | 4 | 32h | 702.500 | 2.810.000 |
| **Sprint 8** — 6. Deploy & Đóng | S7 | 05/01/2027 – 11/01/2027 | 5 | 28h | 603.000 | 3.015.000 |
| **BAC (Cơ tuyến trực tiếp)** | | **17/11/2026 – 11/01/2027** | **40** | **348h** | **743.475** | **29.739.000** |

![Biểu đồ Gantt EVM tại ngày báo cáo 08/12/2026](Bieu-do-Gantt-EVM-08-12-2026.png)

---

## 2. Báo cáo hiện trường tại đầu ngày `08/12/2026` (Ngày công `15/40`)

| CV (Sprint) | % Kế hoạch (`08/12`) | % Hoàn thành thực tế | Chi phí thực tế AC (VNĐ) | Bằng chứng thực tế trong hồ sơ/repo |
|---|:---:|:---:|---:|---|
| **Sprint 1** — 1. Khảo sát | 100% | **100,0%** | 3.050.000 | Hoàn thành 100% (`1.1–1.6`): Cổng 0, Phát biểu bài toán, D01, SOW, GitHub, Jira `TS`; tiết kiệm `20.000đ` ở khâu khảo sát thực địa `1.2` (`130k` vs `150k`). |
| **Sprint 2** — 2. Phân tích | 100% | **30,1%** | 1.450.000 | Đạt **30,1%** đúng như bản nộp `01/12`: đã xong **`2.1` (100% — FR/NFR & Phạm vi)**, `2.5` (35% — liệt kê 14 thực thể), `2.6` (50% — khung API/CSDL), `2.7` (50% — Baseline WBS); **chưa vẽ hình 6 sơ đồ (`2.2, 2.3, 2.4 = 0%`)**. Tốn thêm giờ rà soát lặp lại hồ sơ/WBS nên `AC = 1.450.000đ > EV = 1.204.000đ`. |
| **Sprint 3** — 3. Thiết kế | 100% | **0,0%** | 0 | **Chưa thực hiện (`0%`)** toàn bộ 5 công việc thiết kế Figma UI/UX & BE/DB/AI (`3.1–3.5`) trong tuần `01/12–07/12` → `AC = 0đ`, nhưng `PV = 4.180.000đ` đã đến hạn. |
| **Sprint 4** — 4. Code (Phần 1) | 0% | **0,0%** | 0 | Bắt đầu theo kế hoạch từ sáng `08/12/2026` (chưa ghi nhận giờ công hoàn tất). |
| **Sprint 5** — 4. Code (Phần 2) | 0% | **0,0%** | 0 | Chưa tới kỳ (`15/12 – 21/12/2026`). |
| **Sprint 6** — 4. Code (Phần 3) | 0% | **0,0%** | 0 | Chưa tới kỳ (`22/12 – 28/12/2026`, gồm ngày làm bù T7 `26/12`). |
| **Sprint 7** — 5. Testing & UAT | 0% | **0,0%** | 0 | Chưa tới kỳ (`29/12/2026 – 04/01/2027`, nghỉ lễ `01/01`). |
| **Sprint 8** — 6. Deploy & Đóng | 0% | **0,0%** | 0 | Chưa tới kỳ (`05/01 – 11/01/2027`). |
| **TỔNG ĐẾN `08/12/2026`** | **37,83%** | **14,37%** | **4.500.000** | Khớp 100% file đã nộp `01/12` & bằng chứng repo (`S3–S8 = 0%`) |

---

## 3. Tính toán EVM & Chỉ số hiệu suất tại ngày `08/12/2026` (Chuẩn Slide 31, 32, 36)

| CV (Sprint) | AC (`ACWP`) | EV (`BCWP`) | PV (`BCWS`) | CV = `EV - AC` | SV = `EV - PV` | CPI = `EV / AC` | SPI = `EV / PV` |
|---|---:|---:|---:|---:|---:|:---:|:---:|
| **Sprint 1** — 1. Khảo sát | 3.050.000 | 3.070.000 | 3.070.000 | +20.000 | 0 | 1,007 | 1,000 |
| **Sprint 2** — 2. Phân tích | 1.450.000 | 1.204.000 | 4.000.000 | -246.000 | -2.796.000 | 0,830 | 0,301 |
| **Sprint 3** — 3. Thiết kế | 0 | 0 | 4.180.000 | 0 | -4.180.000 | — | 0,000 |
| **Sprint 4** — 4. Code (Phần 1) | 0 | 0 | 0 | 0 | 0 | — | — |
| **Sprint 5** — 4. Code (Phần 2) | 0 | 0 | 0 | 0 | 0 | — | — |
| **Sprint 6** — 4. Code (Phần 3) | 0 | 0 | 0 | 0 | 0 | — | — |
| **Sprint 7** — 5. Testing & UAT | 0 | 0 | 0 | 0 | 0 | — | — |
| **Sprint 8** — 6. Deploy & Đóng | 0 | 0 | 0 | 0 | 0 | — | — |
| **Tổng đến `08/12/2026`** | **4.500.000** | **4.274.000** | **11.250.000** | **-226.000** | **-6.976.000** | **0,950** | **0,380** |

### Tóm tắt 4 chỉ số trọng tâm (Slide 32 & 36)
- **CPI = `0,950`** (`EV / AC = 4.274.000 / 4.500.000`) → **`< 1`: Vượt ngân sách nhẹ** (mỗi 1 đồng chi ra tạo được `0,95` đồng giá trị công việc; vẫn ở ngưỡng kiểm soát `≥ 0,90`).
- **CV = `-226.000 VNĐ`** (`EV - AC`) → **`< 0`: Vượt chi `226.000 VNĐ`** (do Sprint 2 chi `1.450.000đ` cho `1.204.000đ` giá trị đạt được: `-246.000đ`, bù trừ `+20.000đ` tiết kiệm ở Sprint 1).
- **SPI = `0,380`** (`EV / PV = 4.274.000 / 11.250.000`) → **`< 1`: Chậm tiến độ nghiêm trọng** (mới hoàn thành `38,0%` khối lượng kế hoạch đến ngày `08/12`).
- **SV = `-6.976.000 VNĐ`** (`EV - PV`) → **`< 0`: Trễ `-6.976.000 VNĐ`** (gồm `-2.796.000đ` phần vẽ 6 sơ đồ Sprint 2 và `-4.180.000đ` toàn bộ Sprint 3 chưa thực hiện).

### Đối chiếu diễn biến giữa 2 kỳ báo cáo (`01/12/2026` → `08/12/2026`)

| Kỳ kiểm tra | Mốc ngày LV | PV (VNĐ) | EV (VNĐ) | AC (VNĐ) | CV (VNĐ) | SV (VNĐ) | CPI | SPI | T dự báo |
|---|:---:|---:|---:|---:|---:|---:|:---:|:---:|:---:|
| Kỳ 1 (`01/12/2026` — Đã nộp) | 10 / 40 | 7.070.000 | 4.274.000 | 4.500.000 | -226.000 | -2.796.000 | 0,950 | 0,605 | 66,2 ngày LV |
| **Kỳ 2 (`08/12/2026` — Hiện tại)** | **15 / 40** | **11.250.000** | **4.274.000** | **4.500.000** | **-226.000** | **-6.976.000** | **0,950** | **0,380** | **105,3 ngày LV** |

---

## 4. Dự báo chi phí và thời gian hoàn thành (Chuẩn Slide 33)

| Chỉ số dự báo | Công thức (Slide 33) | Kết quả | Diễn giải & Mức cảnh báo |
|---|---|---:|---|
| **BAC** *(Cost Baseline trực tiếp)* | Tổng cơ tuyến 8 Sprints | **29.739.000 VNĐ** | Tách riêng quỹ dự phòng 10% (`2.973.900 VNĐ`); Tổng phê duyệt = `32.712.900 VNĐ` |
| **EAC (1)** *(Hiệu suất chi phí giữ nguyên)* | `BAC / CPI` | **31.311.535 VNĐ** | Dự kiến vượt cơ tuyến `1.572.535đ`, nhưng **vẫn nằm trong** quỹ dự phòng 10% (`2.973.900đ`) |
| **EAC (2)** *(Chênh lệch không lặp lại)* | `AC + (BAC - EV)` | **29.965.000 VNĐ** | Nếu phần còn lại bám chuẩn kế hoạch, chỉ vượt đúng `226.000đ` đã phát sinh ở Sprint 2 |
| **EAC (3)** *(Cả chi phí & lịch — kịch bản xấu)* | `AC + (BAC - EV) / (CPI × SPI)` | **75.073.179 VNĐ** | **Cảnh báo đỏ:** nếu không can thiệp để `SPI = 0,380` kéo dài sẽ đội chi phí lên ~`75,1` triệu |
| **ETC** *(Còn cần chi để hoàn thành — EAC 1)* | `EAC - AC` | **26.811.535 VNĐ** | Theo `EAC (2)` không lặp lại: **`25.465.000 VNĐ`** |
| **VAC** *(Chênh lệch khi hoàn thành — EAC 1)* | `BAC - EAC` | **-1.572.535 VNĐ** | **Âm (`-`):** dự kiến vượt cơ tuyến `1.572.535đ` (theo `EAC (2)`: **`-226.000 VNĐ`**) |
| **T dự báo** *(Thời gian hoàn thành)* | `T kế hoạch / SPI` | **105,3 ngày LV** | Tương đương **`147,4` ngày lịch** (vượt xa trần `56` ngày → **bắt buộc can thiệp ngay!**) |

---

## 5. Kết luận & Phương án điều chỉnh tiến độ – chi phí (Chuẩn Slide 36)

> **Kết luận:** Tại ngày **`08/12/2026`** (ngày công `15/40`), dự án `QL32-W` **vừa vượt chi phí nhẹ (`CPI = 0,950`; `CV = -226.000 VNĐ`) vừa chậm tiến độ nghiêm trọng (`SPI = 0,380`; `SV = -6.976.000 VNĐ`)**. Nguyên nhân chính nằm ở **Sprint 2** (chi `1.450.000đ` cho `1.204.000đ` giá trị hoàn thành, còn nợ 6 sơ đồ vẽ `-2.796.000đ`) và **Sprint 3** (chưa triển khai trong tuần `01–07/12`, trễ trọn `-4.180.000đ`). Nếu không điều chỉnh, thời gian dự báo sẽ kéo dài lên **`105,3` ngày làm việc** (vượt hạn `11/01/2027`).

**Kế hoạch can thiệp cứu tiến độ ngay trong tuần `08/12 – 14/12/2026` (trước báo cáo `15/12`):**
1. **Áp dụng Fast-tracking (làm song song) + Crashing (tăng cường cuối tuần):** Theo bảng nhân sự đã nộp, tổng kế hoạch chỉ dùng **`348h / 480h` (`72,5%` công suất)** — đội còn dư **`132 giờ` công suất trống** (Bảo dư `64h`, Kiên dư `36h`, Trực dư `32h`) và quỹ dự phòng rủi ro `10%` (**`2.973.900 VNĐ`**) còn nguyên vẹn.
2. **Phân việc nước rút từ `08/12` đến tối `14/12/2026` (để kéo `SPI` tăng mạnh trước buổi báo cáo Thứ Ba `15/12`):**
   - **Ngày `08–09/12`:** Dứt điểm trọn bộ **6 sơ đồ Sprint 2 (`2.2–2.7`)** để đóng Mốc `M2` (+`2.796.000đ` EV).
   - **Ngày `10–13/12` (gồm tăng cường T7–CN `12–13/12`):** Chạy song song **Sprint 3 (`3.1–3.5`)** — Bảo chốt Figma UI/UX, Kiên chốt OpenAPI + Migration SQL PostgreSQL + Seed, Trực chốt Prompt/SOP/7 Tools CommandCode → đóng Mốc `M3` (+`4.180.000đ` EV).
   - **Song song từ `11/12`:** Trực khởi tạo khung repo Node/TS + CI/CD (`4.1.3`) để sẵn sàng bước vào Code E1–E3 mà vẫn giữ mục tiêu mốc giữa kỳ `21/12` và bảo vệ `11/01/2027`.
3. **Kiểm soát chi phí (`CPI ≥ 0,90`):** Khóa chặt phạm vi theo `THONG-TIN-NGHIEP-VU.md` (không để phát sinh scope creep), dùng công cụ vẽ nhanh (Mermaid/Draw.io → xuất PNG) để không phát sinh thêm giờ chỉnh sửa lặp lại như Sprint 2.

---

## Phụ lục: Đối soát PV / EV / SV chi tiết cấp công việc WBS (`1.1` – `6.7`, 42 đầu việc)

*(Ghi chú trung thực: `AC = 4.500.000 VNĐ` và `CV = -226.000 VNĐ` được theo dõi ở cấp Sprint tại Bảng 1 đúng theo file đã nộp `01/12`, không tự ý phân bổ giả định xuống từng đầu việc con của Sprint 2.)*

| Mã | Sprint | Công việc | Thời gian | BAC (VNĐ) | % KH | % HT | PV (VNĐ) | EV (VNĐ) | SV = EV - PV | SPI |
|:---:|:---:|---|:---:|---:|:---:|:---:|---:|---:|---:|:---:|
| `1.1` | Sprint 1 | Xác định đối tượng khảo sát (Ai: Giám đốc, Kế hoạch, Tổ trưởng, Công nhân tại Xưởng may TBK) | 17/11–17/11 | 320.000 | 100% | 100% | 320.000 | 320.000 | 0 | 1,000 |
| `1.2` | Sprint 1 | Khảo sát quy trình thực tế tại Xưởng may TBK (nhận đơn, chia chuyền, ghi sản lượng giờ) | 18/11–19/11 | 790.000 | 100% | 100% | 790.000 | 790.000 | 0 | 1,000 |
| `1.3` | Sprint 1 | Thu thập biểu mẫu giấy/Excel hiện có & phác thảo luồng màn hình nhập liệu ban đầu | 18/11–19/11 | 600.000 | 100% | 100% | 600.000 | 600.000 | 0 | 1,000 |
| `1.4` | Sprint 1 | Lập Phát biểu bài toán, Tôn chỉ dự án (D01), SOW & Thiết lập GitHub GitFlow, Jira (TS) | 20/11–23/11 | 720.000 | 100% | 100% | 720.000 | 720.000 | 0 | 1,000 |
| `1.5` | Sprint 1 | Chuẩn hóa nghiệp vụ Cổng 0 (công thức VTI, lương khoán) & bộ quy chế SOP nháp cho AI | 20/11–23/11 | 640.000 | 100% | 100% | 640.000 | 640.000 | 0 | 1,000 |
| `2.1` | Sprint 2 | Phân tích hệ thống: Chức năng (tương tác FR-01..33), Phi chức năng (NFR-01..10) & Phát biểu phạm vi | 24/11–25/11 | 640.000 | 100% | 100% | 640.000 | 640.000 | 0 | 1,000 |
| `2.2` | Sprint 2 | Vẽ Use Case Diagram 2 cấp (Tổng quát toàn xưởng + Phân rã chi tiết từng cụm chức năng) | 24/11–25/11 | 720.000 | 100% | 0% | 720.000 | 0 | -720.000 | 0,000 |
| `2.3` | Sprint 2 | Vẽ Activity Diagram (Luồng nhập/chốt SL 2 tầng, xử lý biến động đơn, quy trình lương khoán) | 24/11–25/11 | 600.000 | 100% | 0% | 600.000 | 0 | -600.000 | 0,000 |
| `2.4` | Sprint 2 | Vẽ Sequence Diagram (Tương tác đăng nhập, chốt khóa 409, Chatbot CommandCode Tool Calling) | 26/11–27/11 | 720.000 | 100% | 0% | 720.000 | 0 | -720.000 | 0,000 |
| `2.5` | Sprint 2 | Vẽ Class Diagram & Thiết kế ERD (Sơ đồ lớp + Sơ đồ thực thể kết hợp ≥ 8 bảng, ~14 bảng) | 26/11–27/11 | 640.000 | 100% | 35% | 640.000 | 224.000 | -416.000 | 0,350 |
| `2.6` | Sprint 2 | Chuyển đổi sang RD (Relational Diagram — Lược đồ quan hệ khóa chính/khóa ngoại) | 30/11–30/11 | 320.000 | 100% | 50% | 320.000 | 160.000 | -160.000 | 0,500 |
| `2.7` | Sprint 2 | Rà soát khớp toàn bộ 6 loại sơ đồ (Use Case 2 cấp, Activity, Sequence, Class, ERD, RD) & Lưu Baseline | 30/11–30/11 | 360.000 | 100% | 50% | 360.000 | 180.000 | -180.000 | 0,500 |
| `3.1` | Sprint 3 | Thiết kế Figma Desktop UI/UX (Dashboard GD, Danh mục Mã hàng, Đơn hàng, Kế hoạch, Báo cáo, Lương) | 01/12–03/12 | 900.000 | 100% | 0% | 900.000 | 0 | -900.000 | 0,000 |
| `3.2` | Sprint 3 | Thiết kế Figma Mobile Web (≥ 375px cho Tổ trưởng & Công nhân) + Layout TV Kiosk 16:9 (1920×1080) | 04/12–07/12 | 600.000 | 100% | 0% | 600.000 | 0 | -600.000 | 0,000 |
| `3.3` | Sprint 3 | Thiết kế kiến trúc Backend REST API, Swagger/OpenAPI Spec & Script tạo bảng PostgreSQL | 01/12–03/12 | 960.000 | 100% | 0% | 960.000 | 0 | -960.000 | 0,000 |
| `3.4` | Sprint 3 | Thiết kế bộ dữ liệu Seed mô phỏng & Quy tắc tính toán (Cảnh báo 3 loại, Năng suất VTI, Lương khoán) | 04/12–07/12 | 640.000 | 100% | 0% | 640.000 | 0 | -640.000 | 0,000 |
| `3.5` | Sprint 3 | Thiết kế kiến trúc tích hợp Chatbot AI CommandCode (System Prompt, tài liệu SOP, JSON Schema 7 Tools) | 01/12–03/12 | 1.080.000 | 100% | 0% | 1.080.000 | 0 | -1.080.000 | 0,000 |
| `4.1.1` | Sprint 4 | [BE] Khởi tạo Node/TS + DB; Code API Auth/RBAC, Kiosk Token, CRUD Mã hàng, Đơn hàng (biến động), Chuyền/Ca/KH | 08/12–10/12 | 960.000 | 0% | 0% | 0 | 0 | 0 | — |
| `4.1.2` | Sprint 4 | [FE] Dựng layout 5 vai trò + trang Cá nhân CN; Code UI User, Danh mục Mã hàng, Đơn hàng & Kế hoạch chuyền | 08/12–10/12 | 900.000 | 0% | 0% | 0 | 0 | 0 | — |
| `4.1.3` | Sprint 4 | [FULL] Thiết lập GitHub GitFlow CI/CD, Jira board (TS) & chuẩn bị Seed data khung | 08/12–10/12 | 1.080.000 | 0% | 0% | 0 | 0 | 0 | — |
| `4.1.4` | Sprint 4 | [FULL] Ghép FE↔BE E1–E3, tạo Pull Request release/v0.1 → main & rà soát Sprint Review 4 | 11/12–14/12 | 720.000 | 0% | 0% | 0 | 0 | 0 | — |
| `4.2.1` | Sprint 5 | [BE] Code API SL giờ chuyền + phân bổ cuối ca + chốt khóa 409 + Admin unlock + 3 Cảnh báo + Báo cáo NS VTI | 15/12–17/12 | 960.000 | 0% | 0% | 0 | 0 | 0 | — |
| `4.2.2` | Sprint 5 | [FE] Code Mobile Web (≥ 375px) nhập SL bậc thang mã→đơn + phân bổ ca + Trung tâm Cảnh báo + Biểu đồ NS | 15/12–17/12 | 900.000 | 0% | 0% | 0 | 0 | 0 | — |
| `4.2.3` | Sprint 5 | [FULL] Code tích hợp Chatbot AI CommandCode Provider API (bám CSDL + tài liệu SOP + chat_logs) | 15/12–17/12 | 1.132.000 | 0% | 0% | 0 | 0 | 0 | — |
| `4.2.4` | Sprint 5 | [FE] Code Chat Widget nổi + chuẩn bị Slide báo cáo thuyết trình giữa kỳ (≥ 50%) | 18/12–21/12 | 600.000 | 0% | 0% | 0 | 0 | 0 | — |
| `4.2.5` | Sprint 5 | [FULL] Ghép E4–E7, tạo release/v0.2 → main & Thuyết trình giữa kỳ | 18/12–21/12 | 720.000 | 0% | 0% | 0 | 0 | 0 | — |
| `4.3.1` | Sprint 6 | [BE] Code API Dashboard TV (/tv/board + Kiosk Token), Tính/Chốt kỳ lương khoán & Read/Write Tool Handlers | 22/12–25/12 | 1.280.000 | 0% | 0% | 0 | 0 | 0 | — |
| `4.3.2` | Sprint 6 | [FE] Code màn hình TV Kiosk 1920×1080 (auto-refresh 30–60s), Kỳ lương, Trang Cá nhân CN & Thẻ xác nhận tool | 22/12–25/12 | 1.200.000 | 0% | 0% | 0 | 0 | 0 | — |
| `4.3.3` | Sprint 6 | [FULL] Code AI Orchestrator Tool Calling (6 read-tools + 1 write-tool acknowledge_alert có xác nhận + Guardrail) | 22/12–25/12 | 1.492.000 | 0% | 0% | 0 | 0 | 0 | — |
| `4.3.4` | Sprint 6 | [FULL] Ghép E8–E10, đồng bộ GitHub PRs/Jira & Đóng băng mã nguồn (Code Freeze) [Làm bù T7 26/12] | 26/12–28/12 | 720.000 | 0% | 0% | 0 | 0 | 0 | — |
| `5.1` | Sprint 7 | [Manual Testing] Lập Test Plan, viết Test Case & Kiểm thử thủ công UI/UX 5 vai trò + Responsive + TV Kiosk | 29/12–30/12 | 640.000 | 0% | 0% | 0 | 0 | 0 | — |
| `5.2` | Sprint 7 | [Auto Testing — Hộp trắng] Unit Test & Integration Test (Jest/Vitest: hàm NS VTI, chốt khóa 409, lương khoán, biến động) | 29/12–30/12 | 720.000 | 0% | 0% | 0 | 0 | 0 | — |
| `5.3` | Sprint 7 | [Auto Testing — Hộp đen] Chạy API Automated Test (Postman/Supertest) + E2E Playwright & Bộ ≥ 30 câu test Chatbot AI | 31/12–31/12 | 320.000 | 0% | 0% | 0 | 0 | 0 | — |
| `5.4` | Sprint 7 | Sửa lỗi giao diện FE (Bug fixing) & Chuẩn bị màn hình Demo cho UAT | 31/12–31/12 | 300.000 | 0% | 0% | 0 | 0 | 0 | — |
| `5.5` | Sprint 7 | Ẩn danh PII dữ liệu khảo sát & Chạy UAT trực tiếp với người dùng thật tại Xưởng may TBK | 04/01–04/01 | 470.000 | 0% | 0% | 0 | 0 | 0 | — |
| `5.6` | Sprint 7 | Rà soát & nghiệm thu kết quả UAT + phân tích Pareto lỗi & chốt danh sách tinh chỉnh cuối | 04/01–04/01 | 360.000 | 0% | 0% | 0 | 0 | 0 | — |
| `6.1` | Sprint 8 | Mua Tên miền .com (25.000đ/năm) & nâng cấp Hosting Render (Web Starter + PostgreSQL Basic 2 tháng) | 05/01–05/01 | 1.055.000 | 0% | 0% | 0 | 0 | 0 | — |
| `6.2` | Sprint 8 | Trỏ DNS Tên miền .com, bật SSL HTTPS, cấu hình env (COMMAND_CODE_API_KEY, TV_KIOSK_TOKEN) & Deploy Production | 06/01–06/01 | 360.000 | 0% | 0% | 0 | 0 | 0 | — |
| `6.3` | Sprint 8 | Nạp dữ liệu mẫu chuẩn + Smoke Test E2E & kiểm thử hiệu năng (< 2s API, < 15s Chatbot) trên Production | 07/01–07/01 | 320.000 | 0% | 0% | 0 | 0 | 0 | — |
| `6.4` | Sprint 8 | Hoàn thiện tài liệu hướng dẫn sử dụng & Quay Video Demo 5–7 phút trên tên miền thật | 07/01–08/01 | 600.000 | 0% | 0% | 0 | 0 | 0 | — |
| `6.5` | Sprint 8 | Hoàn thiện trọn bộ hồ sơ quản lý dự án D01–D27 (đối soát khớp GitHub, Jira TS & MS Project/Excel) | 08/01–08/01 | 320.000 | 0% | 0% | 0 | 0 | 0 | — |
| `6.6` | Sprint 8 | Merge release/v1.0 → main, gắn Tag v1.0 & Tổng duyệt bảo vệ đồ án MAN104 | 11/01–11/01 | 360.000 | 0% | 0% | 0 | 0 | 0 | — |
| **TỔNG** | **42 Tasks** | **Tổng đối soát toàn dự án (Khớp 100% Bảng 1)** | **17/11–11/01** | **29.739.000** | **37,83%** | **14,37%** | **11.250.000** | **4.274.000** | **-6.976.000** | **0,380** |
