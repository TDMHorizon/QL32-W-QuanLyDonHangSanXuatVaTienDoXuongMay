# KẾ HOẠCH ĐIỀU CHỈNH CƠ TUYẾN TỪ V1 SANG V2 (PHƯƠNG ÁN V2-B)

**Dự án:** QL32-W — Website quản lý đơn hàng sản xuất và tiến độ xưởng may tích hợp Chatbot AI  
**Học phần:** Quản lý dự án CNTT (MAN104 — Đại học Công nghệ TP.HCM — HUTECH)  
**Giảng viên hướng dẫn:** ThS. Nguyễn Hữu Trung  
**Đơn vị thực tế:** Xưởng may TBK | **Nhóm thực hiện:** Nhóm 12 — TBK (Đỗ Minh Trực, Phan Quốc Bảo, Trần Ngô Trung Kiên)  
**Mốc tái lập cơ tuyến (Re-baseline Date):** Thứ Ba, **08/12/2026** (Chuẩn bị báo cáo trên lớp Thứ Ba, **15/12/2026**)  
**Nguyên tắc bảo toàn hồ sơ:** Toàn bộ hồ sơ V1 đã nộp (01/12/2026) và Báo cáo hiện trạng EVM V1 (08/12/2026) được **giữ nguyên bản đối chứng**; bộ hồ sơ V2-B được lưu riêng làm cơ tuyến điều hành mới từ 08/12/2026 đến 11/01/2027.

---

## 1. CƠ SỞ TÁI LẬP CƠ TUYẾN TỪ HIỆN TRẠNG THỰC TẾ V1 (MỐC 08/12/2026)

Theo Báo cáo EVM thực tế V1 chốt tại **08/12/2026** (hết Tuần 3 — `15/40` ngày làm việc theo lịch gốc), nhóm mới hoàn thành trọn vẹn **Sprint 1 (100%)** và **30,1% Sprint 2** (`2.1` xong 100%, `2.5` đạt 35%, `2.6`–`2.7` đạt 50%; chưa vẽ đủ 6 sơ đồ UML/CSDL ở Sprint 2 và chưa bắt đầu Sprint 3 — Thiết kế). Kết quả đo lường EVM V1 cho thấy dự án rơi vào **vùng cảnh báo đỏ**:

| Chỉ số EVM V1 (08/12/2026) | Giá trị thực tế | Ngưỡng chuẩn | Đánh giá & Rủi ro nếu KHÔNG điều chỉnh |
|---|---:|---:|---|
| **PV (BCWS)** — Giá trị kế hoạch | **11.250.000 VNĐ** | 37,8% BAC | Đáng lẽ phải hoàn tất trọn vẹn Sprints 1, 2 và 3 |
| **EV (BCWP)** — Giá trị thu được | **4.274.000 VNĐ** | 14,4% BAC | Thiếu hụt tiến độ nặng tại Sprint 2 (`-2.796.000đ`) & Sprint 3 (`-4.180.000đ`) |
| **AC (ACWP)** — Chi phí thực tế | **4.500.000 VNĐ** | S1: 3,05tr + S2: 1,45tr | S3–S8 = `0đ` (chưa thực hiện) |
| **CV = EV − AC** | **-226.000 VNĐ** | ≥ 0 | Vượt nhẹ ngân sách thực hiện tại S2 (làm lại 2.5–2.7) |
| **SV = EV − PV** | **-6.976.000 VNĐ** | ≥ 0 | **Trễ tiến độ nghiêm trọng** (`-6.976.000 VNĐ` giá trị việc chưa làm) |
| **CPI = EV / AC** | **0,950** | ≥ 1,000 | Hiệu suất chi phí giảm nhẹ (mỗi `1đ` chi ra tạo `0,950đ` giá trị) |
| **SPI = EV / PV** | **0,380** | ≥ 1,000 | **Báo động đỏ** — tốc độ mới đạt `38,0%` kế hoạch gốc |
| **EAC (1) = BAC / CPI** | **31.311.535 VNĐ** | ≤ BAC (`29,74tr`) | Nguy cơ vượt cơ tuyến V1 **`+1.572.535 VNĐ`** (ETC(1) = `26.811.535đ`) |
| **EAC (3) = AC + (BAC−EV)/(CPI×SPI)** | **75.073.179 VNĐ** | ≤ `32,71tr` | Nếu giữ nguyên tốc độ chậm `SPI=0,380`, tổng chi phí vỡ kịch trần! |
| **Thời gian dự báo (T = 40 / SPI)** | **105,3 ngày LV** (`147,4` ngày lịch) | ≤ 40 ngày LV (56 ngày lịch) | **Trễ +65,3 ngày LV (+91,4 ngày lịch)** — vỡ hạn bảo vệ `11/01/2027`! |

Ngoài ra, nếu dồn nguyên `297,2` giờ công còn lại của V1 vào đúng `25` ngày làm việc còn lại (`100h` công suất/người @ `4h`/ngày) mà không điều chỉnh lịch và nhân sự, Tech Lead **Đỗ Minh Trực** sẽ bị **quá tải nghiêm trọng ở mức `118,0h / 100h` (`118%`)**, chắc chắn làm tắc đường găng (`Critical Path`) ở giai đoạn Thiết kế AI, Code Fullstack và Deploy.

---

## 2. CHIẾN LƯỢC PHỤC HỒI V2-B: BA KỸ THUẬT ĐIỀU CHỈNH (PMBOK / MAN104 BÀI 4.5)

Nhóm 12 lựa chọn phương án **V2-B (Phục hồi toàn diện, giữ nguyên 100% phạm vi `E1–E10`, giữ nguyên hạn `11/01/2027` đúng `56` ngày lịch và không vượt Tổng ngân sách phê duyệt `32.712.900 VNĐ`)** bằng cách phối hợp đồng thời **3 kỹ thuật chuẩn PMBOK**:

### 2.1. Kỹ thuật 1 — San tải nguồn lực (Resource Leveling)
- **Chuyển mã `2.2` (Vẽ Use Case Diagram 2 cấp — `8,0h`):** Từ Đỗ Minh Trực (`90.000đ/h`) sang **Trần Ngô Trung Kiên** đúng vai trò Business Analyst (`80.000đ/h`) → Giải phóng `8,0h` cho Tech Lead và **tiết kiệm `80.000 VNĐ`**.
- **Chuyển `4,0h` phần UI Kit / Seed khung của mã `4.1.3`:** Từ Đỗ Minh Trực (`90.000đ/h`) sang **Phan Quốc Bảo** đúng vai trò Frontend / UI-UX tại mã `4.1.2` (`75.000đ/h`) → Giải phóng `4,0h` cho Tech Lead và **tiết kiệm `60.000 VNĐ`**.
- **Kết quả San tải:** Giảm tổng tải của Đỗ Minh Trực từ `118,0h` xuống **`106,0h`**, đồng thời **tiết kiệm trực tiếp `140.000 VNĐ`** chi phí nhân công chuẩn (`24.516.000đ` → **`24.376.000đ`**).

### 2.2. Kỹ thuật 2 — Nén tiến độ bằng tăng ca có kiểm soát (Crashing — OT `1,5×`)
- Bổ sung **`+2` ngày Thứ Bảy làm việc tăng ca (`12/12/2026` và `19/12/2026`)**, mỗi ngày `4h/người`, áp dụng đúng hệ số `OvertimeRate = 1,5×` trong file XML MS Project (Trực `135k/h`, Kiên `120k/h`, Bảo `112,5k/h` — phần phụ trội `+50%` lần lượt `45k/h`, `40k/h`, `37,5k/h`).
- Cùng với ngày Thứ Bảy làm bù cố định **`26/12/2026`** (`1,0×`, bù cho ngày nghỉ Tết Dương lịch `01/01/2027`), tổng số ngày làm việc toàn dự án tăng từ `40` lên **`42` ngày làm việc** (vẫn nằm gọn trong **`56` ngày lịch `17/11/2026 – 11/01/2027`**!).
- **Tổng quỹ giờ khả dụng còn lại (từ `08/12` đến `11/01`):** `27 ngày LV × 4h = 108h/người` (`324h` toàn đội). Cả 3 thành viên đạt **0% quá tải** (Trực `98,1%`, Kiên `91,9%`, Bảo `85,2%`).
- **Phụ trội OT (`22h` tăng ca):** Trực `8h × 45k` (`360k`) + Bảo `8h × 37,5k` (`300k`) + Kiên `6h × 40k` (`240k`) = **`+900.000 VNĐ`**.

### 2.3. Kỹ thuật 3 — Thực hiện song song các công việc đường găng (Fast-tracking)
1. **GĐ 2 ↔ GĐ 3 (Chồng lấn `10/12 – 12/12`):** Ngay khi Kiên hoàn tất `2.2` Use Case 2 cấp (`09/12`), Bảo lập tức khởi chạy `3.1` Thiết kế Figma UI/UX (`10/12`) song song lúc Kiên–Trực hoàn thiện ERD/RD/Class Diagram để đóng mốc `M2` vào T7 `12/12`.
2. **GĐ 3 ↔ GĐ 4 (Tách hạt `3.4` Seed & khởi chạy Code sớm từ `15/12`):** Kiến trúc BE/DB (`3.2`) và AI CommandCode (`3.3`) khóa hợp đồng OpenAPI xong vào `16/12` (`M3`), cho phép `4.1.1` (Auth/RBAC/CRUD) bắt đầu sớm từ `15/12` và tách phần `3.4` bộ dữ liệu mẫu xưởng may chạy `21–22/12`.
3. **GĐ 4 (Song song Chatbot AI `4.2.3` & Mức Tốt `4.3.3`):** Trực mở luồng tích hợp Chatbot AI sớm từ `17/12` song song FE/BE Sprint 5, rút ngắn trễ mốc `M6` (Code Freeze `E1–E10`) xuống chỉ còn `+4` ngày LV (`04/01/2027`).
4. **GĐ 4 ↔ GĐ 5 (Test sớm song song Code Freeze):** `5.1` (Manual Testing UI/UX) khởi chạy sớm từ `31/12/2026` song song `4.3.4` (Code Freeze), đảm bảo hoàn tất đủ cả Manual + Automated Testing (`5.1–5.4`) và nghiệm thu UAT trực tiếp tại Xưởng may TBK (`5.5`, mốc `M7`) vào **`06/01/2027`**.
5. **GĐ 5 ↔ GĐ 6 (Chuẩn bị hạ tầng sớm `30/12`, giữ đúng trình tự Deploy → Smoke Test):** Mã `6.1` (Mua tên miền `.com` `25.000đ/năm` & nâng cấp Render Pro) thực hiện sớm `30/12/2026`; ngay sau khi UAT đạt (`06/01`), tiến hành `6.2` Deploy Production (`07/01`), `6.3` Smoke Test Prod + `5.6` Ký biên bản nghiệm thu + `6.4` Quay video demo trên domain thật (`08/01`), và chốt `6.6` **Tag v1.0 & Bảo vệ đúng hạn `11/01/2027` (`M8` — `0` ngày trễ!)**.

---

## 3. SO SÁNH TỔNG THỂ V1 vs DỰ BÁO V1 vs KẾ HOẠCH V2-B

| Chỉ tiêu quản lý dự án | Kế hoạch gốc V1 (Đã nộp 01/12) | Dự báo V1 nếu KHÔNG sửa (Tại 08/12) | Kế hoạch điều chỉnh V2-B | Hiệu quả phục hồi V2-B |
|---|---:|---:|---:|---|
| **Phạm vi sản phẩm (Scope)** | 100% MVP + 3 Mức Tốt (E1–E10) | Nguy cơ cắt bỏ Mức Tốt | **100% MVP + 3 Mức Tốt (E1–E10)** | **Giữ nguyên 100% phạm vi cam kết** |
| **Thời gian lịch (Calendar)** | 56 ngày (`17/11 – 11/01/2027`) | 147,4 ngày (**Trễ +91,4 ngày**) | **56 ngày (`17/11 – 11/01/2027`)** | **Đúng hạn bảo vệ `11/01/2027` (≤ 56 ngày)** |
| **Ngày làm việc (Workdays)** | 40 ngày LV | 105,3 ngày LV | **42 ngày LV** (`15` qua + `27` còn) | `+2` ngày T7 OT; cứu `63,3` ngày LV trễ |
| **Khối lượng việc còn lại** | 297,2 giờ | 297,2 giờ | **297,2 giờ** (`275,2h` chuẩn + `22h` OT) | Khớp 100% từng đầu việc (không cắt việc) |
| **Tải Đỗ Minh Trực (08/12–11/01)** | 118,0h / 100h (**QUÁ TẢI 118%**) | Tắc đường găng | **106,0h / 108h (98,1% — 0% quá tải)** | San 12h + 2 T7 → chấm dứt quá tải |
| **Cơ tuyến chi phí trực tiếp (BAC)** | 29.739.000 VNĐ | 31.311.535 VNĐ *(EAC1)* | **30.725.000 VNĐ** | Tăng ròng `+986.000 VNĐ` (rút từ dự phòng) |
| **Chi phí còn lại cần chi (ETC)** | 25.465.000 VNĐ | 26.811.535 VNĐ *(ETC1)* | **26.225.000 VNĐ** | **Rẻ hơn ETC(1) của V1 tới `586.535 VNĐ`!** |
| **Quỹ dự phòng 10% còn dư** | 2.973.900 VNĐ (100%) | 1.401.365 VNĐ *(nếu theo EAC1)* | **1.987.900 VNĐ (66,8%)** | Chỉ dùng `33,2%` dự phòng; còn dư lớn cho UAT |
| **Tổng ngân sách duyệt (Project Budget)** | **32.712.900 VNĐ** | Vỡ nếu theo EAC(3) `75,07tr` | **32.712.900 VNĐ** | **`0 VNĐ` chênh lệch — KHÔNG vượt ngân sách D01/SOW!** |

### 3.1. Bảng đối chiếu 8 Mốc tiến độ chính (Milestones `M1 – M8`)

| Mốc | Nội dung bàn giao | Ngày V1 (Gốc) | Ngày V2-B (Điều chỉnh) | Giải thích kỹ thuật |
|---|---|---:|---:|---|
| **M1** | Duyệt Phát biểu bài toán & Tôn chỉ D01 | 23/11/2026 | **23/11/2026** | Đúng hạn (Đã hoàn thành 100%) |
| **M2** | Hoàn tất đủ 6 sơ đồ Phân tích & Baseline | 30/11/2026 | **12/12/2026** | Dời sang 12/12 (T7 OT) — Bù trọn 6 sơ đồ + san tải 2.2 sang Kiên |
| **M3** | Chốt Figma UI/UX & Hợp đồng OpenAPI/DB | 07/12/2026 | **16/12/2026** | Dời sang 16/12 (Fast-tracking song song S2 từ 10/12) |
| **M4** | Phát hành Tag v0.1 (Code MVP E1–E3) | 14/12/2026 | **22/12/2026** | Dời sang 22/12 (Code BE/FE chạy song song + T7 19/12 OT) |
| **M5** | Phát hành Tag v0.2 (Hoàn thành 100% MVP E1–E7) | 21/12/2026 | **29/12/2026** | Dời sang 29/12 (Chatbot 4.2.3 Fast-track sớm từ 17/12) |
| **M6** | Đóng băng mã nguồn Code Freeze (E1–E10) | 28/12/2026 | **04/01/2027** | Dời +4 ngày LV sang 04/01 (Manual Test 5.1 chạy song song từ 31/12) |
| **M7** | Hoàn tất Testing (Manual+Auto) & UAT Xưởng TBK | 04/01/2027 | **06/01/2027** | Chỉ còn trễ +2 ngày LV (06/01) nhờ Fast-track 5.1–5.4 |
| **M8** | Deploy (.com 25k + Render), Tag v1.0 & Bảo vệ | 11/01/2027 | **11/01/2027** | VỀ ĐÍCH ĐÚNG HẠN 11/01/2027 (0 ngày trễ — bảo toàn 56 ngày lịch!) |

### 3.2. Biểu đồ Gantt so sánh trực quan V1 (Gốc) vs V2-B (Điều chỉnh)

![Biểu đồ Gantt So sánh V1 vs V2-B — Dự án QL32-W](Bieu-do-Gantt-So-Sanh-V1-vs-V2-QL32-W.png)

---

## 4. ĐỐI SOÁT TÀI CHÍNH, CHI PHÍ CRASHING & QUỸ DỰ PHÒNG

Theo quy tắc hai tầng ngân sách (PMBOK), **Cơ tuyến chi phí trực tiếp mới (`BAC_V2`)** tăng ròng **`+986.000 VNĐ`** (`+226.000đ` sai lệch thực tế `CV` đã phát sinh tại V1 + `+900.000đ` phụ trội Crashing OT `1,5×` − `140.000đ` tiết kiệm từ San tải). Toàn bộ phần tăng `+986.000 VNĐ` này được **bù đắp 100% từ Quỹ dự phòng rủi ro 10% (`2.973.900 VNĐ`) đã phê duyệt trong D01/SOW**, nhờ đó **Tổng ngân sách dự án (`Project Budget`) giữ nguyên tuyệt đối `32.712.900 VNĐ`**:

| STT | Khoản mục tài chính (V2-B) | Số tiền (VNĐ) | So với V1 / Tỷ lệ | Cơ sở chứng từ |
|---|---|---:|---:|---|
| 1 | Chi phí thực tế đã phát sinh tới 08/12/2026 (`AC_V1`) | **4.500.000** | `+226.000` so với `EV_V1` | S1 (`3.050.000đ`) + S2 (`1.450.000đ`); S3–S8 = `0đ` |
| 2 | Chi phí nhân công chuẩn còn lại (`297,2h` sau san tải) | **24.376.000** | **`-140.000`** nhờ San tải | Giảm từ `24.516.000đ` (V1) xuống `24.376.000đ` |
| 3 | Chi phí phụ trội Crashing OT (`+50%` cho `22h` vào 2 T7) | **900.000** | `+900.000` phí Crashing | Trực `8h×45k` (`360k`) + Bảo `8h×37,5k` (`300k`) + Kiên `6h×40k` (`240k`) |
| 4 | Chi phí mua ngoài còn lại (AI + UAT + Render + `.com` 25k) | **949.000** | `0` (Giữ nguyên V1) | CommandCode `104k` + UAT `150k` + Render/Domain `.com` `695k` |
| **A** | **TỔNG CHI PHÍ CÒN LẠI CẦN CHI (`ETC_V2 = 2 + 3 + 4`)** | **26.225.000** | **Rẻ hơn `ETC(1)` V1 `586.535đ`** | Kiểm soát chi phí tốt hơn để trôi theo `CPI=0,950` (`26.811.535đ`) |
| **B** | **CƠ TUYẾN CHI PHÍ MỚI (`BAC_V2 = AC_V1 + ETC_V2`)** | **30.725.000** | **`+986.000`** vs `BAC_V1` | Tái lập cơ tuyến chi phí chính thức kể từ `08/12/2026` |
| C | Quỹ dự phòng rủi ro 10% đã phê duyệt ở V1 | 2.973.900 | 100,0% Quỹ dự phòng | Đã duyệt trong D01 Tôn chỉ dự án & SOW |
| D | Mức trích từ Quỹ dự phòng để phục hồi tiến độ V2-B | `986.000` | **`33,2%`** quỹ dự phòng | Chỉ cần `1/3` dự phòng để cứu trọn `>63` ngày LV trễ dự báo |
| **E** | **QUỸ DỰ PHÒNG CÒN DƯ CHO GIAI ĐOẠN TESTING & DEPLOY** | **1.987.900** | **`66,8%`** quỹ dự phòng | Đủ an toàn cho phát sinh lỗi UAT, hạ tầng Render |
| **F** | **TỔNG NGÂN SÁCH PHÊ DUYỆT (`Project Budget = B + E`)** | **32.712.900** | **`0` (KHÔNG ĐỔI V1)** | **Bảo toàn 100% cam kết ngân sách với GVHD & Xưởng may TBK** |

---

## 5. PHÂN BỔ NHÂN SỰ SAU SAN TẢI (0% QUÁ TẢI) & KẾ HOẠCH KIỂM SOÁT EVM V2

### 5.1. Cân bằng tải nguồn lực còn lại (`08/12/2026 – 11/01/2027` | `27` ngày LV = `108h`/người)

| Mã | Thành viên & Vai trò | Giờ V1 còn lại | Đơn giá | Giờ chuẩn V2 | Giờ OT (1,5×) | Tổng giờ V2 | Tải V2 (% / 108h) | Nhân công chuẩn | Phụ trội OT | Tổng chi phí NS |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| TV1 | Đỗ Minh Trực (Tech Lead / Fullstack / QA) | 118,0h | 90.000đ | 98,0h | 8,0h | 106,0h | 98,1% | 9.540.000 | 360.000 | 9.900.000 |
| TV2 | Phan Quốc Bảo (FE / UI-UX) | 88,0h | 75.000đ | 84,0h | 8,0h | 92,0h | 85,2% | 6.900.000 | 300.000 | 7.200.000 |
| TV3 | Trần Ngô Trung Kiên (BE / BA / QA) | 91,2h | 80.000đ | 93,2h | 6,0h | 99,2h | 91,9% | 7.936.000 | 240.000 | 8.176.000 |
| **TỔNG** | **Tổng toàn đội còn lại (08/12/2026 – 11/01/2027)** | **297,2h** | — | **275,2h** | **22,0h** | **297,2h** | **91,7%** | **24.376.000** | **900.000** | **25.276.000** |

### 5.2. Cơ tuyến kiểm soát EVM V2 mới theo 5 đợt còn lại (`08/12/2026 – 11/01/2027`)

Tại thời điểm tái lập `08/12/2026`, nhóm khóa phần lịch sử đã thực hiện (`PV_V2 = EV_V2 = AC_V2 = 4.500.000 VNĐ`, đưa `CPI_V2 = 1,000` và `SPI_V2 = 1,000`) và áp dụng bảng phân bổ ngân sách `BAC_V2 = 30.725.000 VNĐ` cho 5 đợt kiểm soát hàng tuần tới ngày bảo vệ:

| Giai đoạn V2-B | Khung thời gian | Ngày LV | Ngân sách `BAC_V2` (VNĐ) | Tỷ trọng (%) | Cổng kiểm soát hàng tuần |
|---|---|---:|---:|---:|---|
| Lịch sử đã thực hiện (S1 + 30,1% S2) | 17/11 – 07/12 | 15 | 4.500.000 | 14,6% | Đã khóa sổ lịch sử tại 08/12/2026 (`CPI=1,000, SPI=1,000`) |
| GĐ 2 Bù (6 sơ đồ UML/CSDL) | 08/12 – 12/12 | 5 | 2.796.000 | 9,1% | Chốt đủ 6 sơ đồ UML/CSDL + Mốc `M2` vào T7 `12/12/2026` |
| GĐ 3 Thiết kế (Figma + BE/DB + AI) | 10/12 – 22/12 | 9 | 4.510.000 | 14,7% | Chốt Figma UI/UX + Hợp đồng OpenAPI (`M3` `16/12`) + Seed `22/12` |
| GĐ 4 Code MVP + Mức Tốt (E1–E10) | 15/12 – 04/01 | 15 | 13.094.000 | 42,6% | Bàn giao `M4 v0.1` (`22/12`), `M5 v0.2` (`29/12`), `M6 Code Freeze` (`04/01`) |
| GĐ 5 Testing (Manual + Auto) & UAT | 31/12 – 08/01 | 6 | 2.810.000 | 9,1% | Hoàn tất Manual + Auto Test + Nghiệm thu UAT Xưởng TBK (`M7` `06/01`) |
| GĐ 6 Deploy (.com 25k + Render) & Đóng | 30/12 – 11/01 | 5 | 3.015.000 | 9,8% | Mua `.com`/Render (`30/12`), Deploy (`07/01`), Smoke Test (`08/01`), `M8 v1.0` (`11/01`) |
| **TỔNG CƠ TUYẾN V2-B (Tại mốc tái lập 08/12/2026)** | **17/11 – 11/01** | **42 LV** | **30.725.000** | **100,0%** | **Tổng cơ tuyến V2-B (Dự phòng còn dư `1.987.900 VNĐ`, Tổng duyệt `32.712.900 VNĐ`)** |

### 5.3. Quy chế kiểm soát kỷ luật hàng tuần (Để bảo vệ `SPI_V2 ≥ 0,95` và `CPI_V2 ≥ 0,98`)
1. **Chốt tiến độ hàng ngày (Daily 15 phút, 21:00 trên Discord/Jira `TS`):** Cập nhật `% hoàn thành` thực tế của từng mã WBS, xử lý ngay bất kỳ đầu việc đường găng nào chậm quá `0,5` ngày.
2. **Mốc báo cáo lớp Thứ Ba `15/12/2026`:** Toàn đội phải chứng minh bằng sản phẩm thật đã hoàn tất trọn vẹn **GĐ 2 (đủ 6 sơ đồ UML/CSDL, đóng `M2` 12/12)**, hoàn thành thiết kế Figma `3.1` (`14/12`) và đang chạy `3.2`/`3.3`/`4.1.1` đúng lịch V2-B (`SPI_V2 = 1,000`).
3. **Kiểm soát quỹ dự phòng còn dư (`1.987.900 VNĐ`):** Mọi khoản chi vượt quá `ETC_V2 = 26.225.000 VNĐ` phải có phê duyệt của Tech Lead (Đỗ Minh Trực) và ghi log thay đổi trong sheet `Chi_Phi_Du_Phong_V2`.

---

## 6. PHỤ LỤC: LỊCH BIỂU CHI TIẾT CÁC ĐẦU VIỆC CÒN LẠI V2-B (`08/12/2026 – 11/01/2027`)

| Mã WBS | Công việc / Mốc (V2-B) | Thời gian | Phụ trách (Sau san tải) | Giờ chuẩn | Giờ OT | Chi phí ETC V2 (VNĐ) | Ghi chú điều chỉnh |
|---|---|---|---|---:|---:|---:|---|
| 2.2 | Vẽ Use Case Diagram 2 cấp (Tổng quát + Phân rã cụm chức năng) [San tải Trực → Kiên BA] | 08/12–09/12 | Trần Ngô Trung Kiên | 8,0h | — | 640.000 | San tải: Trực (90k) → Kiên BA (80k), giảm 80k & giải phóng 8h cho Trực |
| 2.3 | Vẽ Activity Diagram (Luồng SL 2 tầng, biến động đơn, quy trình lương khoán) | 08/12–09/12 | Phan Quốc Bảo | 8,0h | — | 600.000 | Bù ngay 08–09/12 bằng Mermaid/Draw.io |
| 2.4 | Vẽ Sequence Diagram (Đăng nhập, chốt khóa 409, Chatbot CommandCode Tool Calling) | 08/12–09/12 | Đỗ Minh Trực | 8,0h | — | 720.000 | Bù ngay 08–09/12 song song 2.2 & 2.3 |
| 2.5 | Vẽ hoàn thiện Class Diagram & ERD (~14 bảng) [Phần còn lại 65% = 5,2h] | 10/12–11/12 | Trần Ngô Trung Kiên | 5,2h | — | 416.000 | Tiếp nối 35% đã có ở V1 → xuất hình chuẩn 10–11/12 |
| 2.6 | Xuất hình RD (Relational Diagram PK/FK) [Phần còn lại 50% = 2,0h — T7 12/12 OT] | 12/12–12/12 | Trần Ngô Trung Kiên | 0h | 2,0h | 240.000 | Crashing T7 12/12 (2h OT × 1,5) |
| 2.7 | Rà soát khớp 6 sơ đồ UML/CSDL & Chốt lại Baseline V2 [Phần còn lại 50% = 2,0h] | 10/12–10/12 | Đỗ Minh Trực | 2,0h | — | 180.000 | Tiếp nối 50% đã lập WBS ở V1 |
| **2.8** | **Mốc M2 (V2): Hoàn tất đủ 6 sơ đồ Phân tích & Baseline V2** | 12/12–12/12 | Đỗ Minh Trực | 0h | — | 0 | Dời từ 30/11 → 12/12 (đã bù xong trễ S2) |
| 3.1 | Thiết kế Figma Desktop UI/UX (9 màn hình) [Gồm T7 12/12 OT] | 10/12–12/12 | Phan Quốc Bảo | 8,0h | 4,0h | 1.050.000 | Fast-track sau 2.3 (8h chuẩn + 4h T7 12/12 OT) |
| 3.2 | Thiết kế Figma Mobile Web (≥ 375px) + Layout TV Kiosk 16:9 (1920×1080) | 14/12–15/12 | Phan Quốc Bảo | 8,0h | — | 600.000 | Chốt giao diện di động & TV ngày 15/12 |
| 3.3 | Thiết kế kiến trúc BE REST API, Swagger/OpenAPI Spec & Script tạo bảng PostgreSQL | 14/12–16/12 | Trần Ngô Trung Kiên | 12,0h | — | 960.000 | Đường găng: mở khóa ngay cho 4.1.1 Code BE từ 17/12 |
| 3.4 | Thiết kế bộ dữ liệu Seed mô phỏng & Quy tắc tính (3 Cảnh báo, NS VTI, Lương khoán) | 21/12–22/12 | Trần Ngô Trung Kiên | 8,0h | — | 640.000 | Fast-track tách sang 21–22/12 ngay trước 4.2.1 (không chặn 4.1.1) |
| 3.5 | Thiết kế kiến trúc Chatbot AI CommandCode (Prompt, SOP, JSON Schema 7 Tools) [T7 12/12 OT] | 11/12–14/12 | Đỗ Minh Trực | 8,0h | 4,0h | 1.260.000 | Fast-track sau 2.7 (8h chuẩn + 4h T7 12/12 OT) |
| **3.6** | **Mốc M3 (V2): Chốt Figma & Hợp đồng OpenAPI/DB để mở Code** | 16/12–16/12 | Đỗ Minh Trực | 0h | — | 0 | Dời từ 07/12 → 16/12 (nén 10 ngày trễ còn +7 ngày LV) |
| 4.1.1 | [BE] Khởi tạo Node/TS + DB; Code API Auth/RBAC, Kiosk Token, CRUD Mã hàng, Đơn, KH [T7 19/12 OT] | 17/12–19/12 | Trần Ngô Trung Kiên | 8,0h | 4,0h | 1.120.000 | Fast-track ngay sau 3.3 (8h chuẩn + 4h T7 19/12 OT) |
| 4.1.2 | [FE] Layout 5 vai + UI E1–E3 + UI Kit/Seed khung [Nhận san tải +4h từ 4.1.3, T7 19/12 OT] | 16/12–19/12 | Phan Quốc Bảo | 12,0h | 4,0h | 1.350.000 | 12h FE + 4h san tải từ Trực (12h chuẩn + 4h T7 19/12 OT; tiết kiệm 60k) |
| 4.1.3 | [FULL] Thiết lập GitHub GitFlow CI/CD & khung tích hợp FE–BE [8h sau san tải] | 15/12–16/12 | Đỗ Minh Trực | 8,0h | — | 720.000 | Giảm từ 12h → 8h (đã chuyển 4h UI/Seed sang Bảo ở 4.1.2) |
| 4.1.4 | [FULL] Ghép FE↔BE E1–E3, PR release/v0.1 → main & Demo tiến độ giữa kỳ | 21/12–22/12 | Đỗ Minh Trực | 8,0h | — | 720.000 | Báo cáo tiến độ tuần 5 (21/12) & chốt Tag v0.1 (22/12) |
| **4.1.5** | **Mốc M4 (V2): Phát hành Tag v0.1 (E1–E3 chạy thông suốt)** | 22/12–22/12 | Đỗ Minh Trực | 0h | — | 0 | Dời từ 14/12 → 22/12 |
| 4.2.1 | [BE] Code API SL giờ chuyền + phân bổ ca + khóa 409 + 3 Cảnh báo + Báo cáo NS VTI | 23/12–25/12 | Trần Ngô Trung Kiên | 12,0h | — | 960.000 | Chạy ngay sau 3.4 & 4.1.1 |
| 4.2.2 | [FE] Code Mobile Web (≥ 375px) nhập SL bậc thang + Cảnh báo + Biểu đồ NS | 21/12–23/12 | Phan Quốc Bảo | 12,0h | — | 900.000 | Chạy song song 4.1.4 & 3.4 |
| 4.2.3 | [FULL] Code tích hợp Chatbot AI CommandCode Provider API (CSDL + SOP + chat_logs) [T7 19/12 OT] | 17/12–19/12 | Đỗ Minh Trực | 8,0h | 4,0h | 1.312.000 | Fast-track sớm! (8h chuẩn + 4h T7 19/12 OT + 52k CommandCode) |
| 4.2.4 | [FE] Code Chat Widget nổi + cập nhật Slide tiến độ MVP | 24/12–25/12 | Phan Quốc Bảo | 8,0h | — | 600.000 | Hoàn thành 25/12 |
| 4.2.5 | [FULL] Ghép E4–E7, tạo release/v0.2 → main & Kiểm tra MVP hoàn chỉnh | 28/12–29/12 | Đỗ Minh Trực | 8,0h | — | 720.000 | Hoàn tất 100% MVP ngày 29/12 |
| **4.2.6** | **Mốc M5 (V2): Phát hành Tag v0.2 (Hoàn thành 100% MVP E1–E7)** | 29/12–29/12 | ThS. Nguyễn Hữu Trung | 0h | — | 0 | Dời từ 21/12 → 29/12 |
| 4.3.1 | [BE] Code API Dashboard TV (/tv/board + Kiosk Token), Lương khoán & Tool Handlers [Bù T7 26/12] | 26/12–30/12 | Trần Ngô Trung Kiên | 16,0h | — | 1.280.000 | 26/12 (Bù 01/01 — 1,0×), 28, 29, 30/12 |
| 4.3.2 | [FE] Code TV Kiosk 1920×1080, Kỳ lương, Trang Cá nhân CN & Thẻ xác nhận tool [Bù T7 26/12] | 26/12–30/12 | Phan Quốc Bảo | 16,0h | — | 1.200.000 | 26/12 (Bù 01/01 — 1,0×), 28, 29, 30/12 |
| 4.3.3 | [FULL] Code AI Orchestrator Tool Calling (6 read-tools + acknowledge_alert + Guardrail) [Bù T7 26/12] | 23/12–26/12 | Đỗ Minh Trực | 16,0h | — | 1.492.000 | Fast-track sớm từ 23–26/12 + 52k CommandCode |
| 4.3.4 | [FULL] Ghép E8–E10, đồng bộ GitHub PRs/Jira & Đóng băng mã nguồn (Code Freeze) | 31/12–04/01 | Đỗ Minh Trực | 8,0h | — | 720.000 | 31/12 & 04/01 (nghỉ Tết DL 01/01) |
| **4.3.5** | **Mốc M6 (V2): Đóng băng mã nguồn (Code Freeze) toàn bộ MVP + Mức Tốt** | 04/01–04/01 | Đỗ Minh Trực | 0h | — | 0 | Dời từ 28/12 → 04/01 (rút ngắn trễ còn +4 ngày LV) |
| 5.1 | [Manual Testing] Lập Test Plan, viết Test Case & Kiểm thử thủ công UI/UX 5 vai + Responsive + TV | 31/12–04/01 | Trần Ngô Trung Kiên | 8,0h | — | 640.000 | Fast-track song song 4.3.4 (nghỉ 01/01) |
| 5.2 | [Auto Testing — Hộp trắng] Unit Test & Integration Test (NS VTI, khóa 409, lương khoán, biến động) | 05/01–06/01 | Đỗ Minh Trực | 8,0h | — | 720.000 | Chạy ngay 05–06/01 sau Code Freeze |
| 5.3 | [Auto Testing — Hộp đen] API Automated Test (Postman/Supertest) + E2E Playwright & ≥ 30 câu AI | 05/01–05/01 | Trần Ngô Trung Kiên | 4,0h | — | 320.000 | Chạy 05/01 |
| 5.4 | Sửa lỗi giao diện FE (Bug fixing) & Chuẩn bị màn hình Demo cho UAT | 05/01–05/01 | Phan Quốc Bảo | 4,0h | — | 300.000 | Fix nhanh 05/01 trước UAT |
| 5.5 | Ẩn danh PII dữ liệu khảo sát & Chạy UAT trực tiếp với người dùng thật tại Xưởng may TBK | 06/01–06/01 | Trần Ngô Trung Kiên | 4,0h | — | 470.000 | UAT thực địa 06/01 (+150k thực địa) |
| 5.6 | Rà soát & nghiệm thu kết quả UAT + phân tích Pareto lỗi & chốt tinh chỉnh cuối | 08/01–08/01 | Đỗ Minh Trực | 4,0h | — | 360.000 | Nghiệm thu cuối trên Production ngày 08/01 |
| **5.7** | **Mốc M7 (V2): Hoàn tất Testing (Manual + Auto) & UAT tại Xưởng may TBK** | 06/01–06/01 | Xưởng may TBK | 0h | — | 0 | Dời chỉ +2 ngày LV so với V1 (04/01 → 06/01) |
| 6.1 | Mua Tên miền .com (25k/năm) & nâng cấp Hosting Render (Starter + PostgreSQL Basic 2 tháng) | 30/12–30/12 | Đỗ Minh Trực | 4,0h | — | 1.055.000 | Chuẩn bị hạ tầng sớm ngày 30/12 (lấp ngày trống của Trực) + 695k |
| 6.2 | Trỏ DNS Tên miền .com, bật SSL HTTPS, cấu hình env & Deploy Production chính thức | 07/01–07/01 | Đỗ Minh Trực | 4,0h | — | 360.000 | Deploy Prod 07/01 ngay sau UAT 06/01 |
| 6.3 | Nạp dữ liệu mẫu chuẩn + Smoke Test E2E & kiểm thử hiệu năng (< 2s API, < 15s Chatbot) trên Prod | 08/01–08/01 | Trần Ngô Trung Kiên | 4,0h | — | 320.000 | Smoke test Prod 08/01 (SAU 6.2 Deploy) |
| 6.4 | Hoàn thiện HDSD (07/01) & Quay Video Demo 5–7 phút trên tên miền .com thật (08/01) | 07/01–08/01 | Phan Quốc Bảo | 8,0h | — | 600.000 | 07/01 viết HDSD, 08/01 quay Video trên Production |
| 6.5 | Hoàn thiện trọn bộ hồ sơ quản lý dự án D01–D27 (khớp GitHub, Jira TS, V1 & V2) | 07/01–07/01 | Trần Ngô Trung Kiên | 4,0h | — | 320.000 | Hoàn thiện hồ sơ 07/01 song song 6.2 |
| 6.6 | Merge release/v1.0 → main, gắn Tag v1.0 & Tổng duyệt bảo vệ đồ án MAN104 | 11/01–11/01 | Đỗ Minh Trực | 4,0h | — | 360.000 | Hoàn tất đúng Thứ Hai 11/01/2027 |
| **6.7** | **Mốc M8 (Go Live V2): Bảo vệ đồ án & Bàn giao v1.0 (BẢO TOÀN 56 NGÀY LỊCH / 42 NGÀY LV)** | 11/01–11/01 | ThS. Nguyễn Hữu Trung | 0h | — | 0 | VỀ ĐÍCH ĐÚNG HẠN 11/01/2027 (0 ngày trễ cuối kỳ!) |

---
*Bộ hồ sơ V2-B đồng bộ 100% giữa: `Nhom12-TBK-WBS-Ke-Hoach-Chi-Phi-V2-QL32-W.xlsx`, `MSProject-WBS-8-Sprints-V2-QL32-W.xml`, `Bieu-do-Gantt-So-Sanh-V1-vs-V2-QL32-W.png` và Báo cáo này.*