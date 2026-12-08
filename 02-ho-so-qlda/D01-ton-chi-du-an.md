# Tôn chỉ dự án (Project Charter) – Website quản lý đơn hàng sản xuất và tiến độ xưởng may tích hợp chatbot AI (QL32-W)

01/12/2026 · Nhóm 12 — TBK

## 1. Thông tin chung

- **Tên dự án (Project Title):** Website quản lý đơn hàng sản xuất và tiến độ xưởng may tích hợp chatbot AI (*Garment Production Order & Workshop Progress Management Website with AI Chatbot* — Mã đề: `QL32-W`).
- **Ngày bắt đầu (Project Start Date):** `17/11/2026`. **Ngày kết thúc dự kiến (Projected Finish Date):** `11/01/2027` *(tròn **56 ngày lịch** / **40 ngày làm việc** trên 08 tuần – 08 Sprint; nghỉ định kỳ Thứ Bảy & Chủ Nhật; **nghỉ lễ Tết Dương lịch: Thứ Sáu `01/01/2027`**, **làm bù: Thứ Bảy `26/12/2026`**)*.
- **Thông tin về kinh phí (Budget Information):** Tổng ngân sách dự kiến **`32.712.900 VNĐ`** *(khớp 100% với WBS Excel & MS Project XML)*, gồm:
  - **Nhân công thực tế (mặt bằng IT TP.HCM 2025–2026, part-time 4h/ngày):** `28.640.000 VNĐ` (`348` giờ công / `480` giờ tối đa, hiệu suất `72,5%`, `0%` quá tải cho 03 thành viên):
    - *Đỗ Minh Trực (Fullstack Developer, Tech Lead, QA/QC – Tester kiêm PM/SM):* `128h × 90.000 VNĐ/giờ = 11.520.000 VNĐ` (`80,0%`)
    - *Trần Ngô Trung Kiên (Backend Developer, Business Analyst/BA, QA/QC – Tester):* `124h × 80.000 VNĐ/giờ = 9.920.000 VNĐ` (`77,5%`)
    - *Phan Quốc Bảo (Frontend Developer, UI/UX Designer):* `96h × 75.000 VNĐ/giờ = 7.200.000 VNĐ` (`60,0%`)
  - **Chi phí mua ngoài thực chi bằng tiền mặt (Make-or-Buy):** `1.099.000 VNĐ` — Hosting **Render** Web Starter 2 tháng (`360.000 VNĐ`) + PostgreSQL Basic-256MB 2 tháng (`310.000 VNĐ`) + Tên miền `.com` ưu đãi năm đầu (`25.000 VNĐ`) + **CommandCode Provider API** `$4` (`104.000 VNĐ`) + Đi lại khảo sát & UAT thực địa tại Xưởng may TBK (`300.000 VNĐ`).
  - **Công cụ quản lý & thiết kế:** `0 VNĐ` — GitHub Private, Jira (**TBK Scrum `TS`**), Figma Education, VS Code, PostgreSQL Local, Microsoft Project (bản quyền nhà trường).
  - **Dự phòng rủi ro (10% trên tổng chi phí trực tiếp):** `2.973.900 VNĐ` (`10% × 29.739.000 VNĐ`).
  - **Kiểm soát ngân sách:** Nhà tài trợ phê duyệt ngân sách; nếu chi phí thực tế vượt `10%` kế hoạch hoặc `CPI < 0,9` thì PM báo Nhà tài trợ ngay trong tuần. Số liệu chi tiết khớp [`Nhom12-TBK-WBS-Ke-Hoach-Chi-Phi-8-Sprints-QL32-W.xlsx`](Nhom12-TBK-WBS-Ke-Hoach-Chi-Phi-8-Sprints-QL32-W.xlsx) và [`MSProject-WBS-8-Sprints-QL32-W.xml`](MSProject-WBS-8-Sprints-QL32-W.xml).
- **Giám đốc dự án (Project Manager):** **Đỗ Minh Trực** – MSSV: `[......]` – ĐT: `[......]` – Email: `[......]`
- **Căn cứ:** [`Phat-bieu-bai-toan.md`](Phat-bieu-bai-toan.md) & [`00-ke-hoach/THONG-TIN-NGHIEP-VU.md`](../00-ke-hoach/THONG-TIN-NGHIEP-VU.md).

---

## 2. Bảng tóm tắt Tôn chỉ dự án (Chuẩn 11 hạng mục Project Charter)

| Hạng mục | Nội dung chốt của dự án QL32-W |
|---|---|
| **Mục đích dự án** *(Project purpose)* | Số hóa quy trình quản lý đơn hàng, kế hoạch chuyền và sản lượng theo giờ tại xưởng may nhỏ; thay thế sổ tay/bảng phấn/Zalo rời rạc bằng hệ thống Web + Chatbot AI nhằm rút ngắn thời gian tra cứu tiến độ, cảnh báo sớm đơn trễ ngay trong ngày, chuẩn hóa năng suất và minh bạch lương khoán (mức ưu tiên cao cho học phần MAN104). |
| **Phạm vi dự án** *(Project scope)* | Xây dựng hoàn chỉnh ứng dụng Web (`FE + BE REST API + CSDL ≥ 8 bảng`) triển khai công khai trên Render, đáp ứng trọn vẹn **MVP** (*Auth/RBAC 5 vai gồm trang Cá nhân CN, Danh mục Mã hàng & Đơn hàng kiểm soát biến động, Kế hoạch chuyền ngày/ca, Sản lượng 2 tầng giờ chuyền & ca công nhân có chốt khóa, 03 loại cảnh báo, Báo cáo năng suất VTI, Chatbot Q&A + SOP*) và **03 hạng mục mức Tốt** (*Dashboard TV Kiosk 16:9, Tính lương khoán kỳ, Chatbot Tool Calling qua API*). |
| **Tiêu chí nghiệm thu** *(Acceptance criteria)* | • Bản chạy thật trên tên miền `.com` (`HTTPS`) trỏ về **Render**, REST API có **Swagger/OpenAPI**, ERD `≥ 8` bảng (~14 bảng), API `< 2s` (sau warm-up), Chatbot `< 15s` có fallback.<br>• Mobile Web Responsive (`≥ 375px`) cho Tổ trưởng/Công nhân; Dashboard TV `1920×1080` refresh `30–60s` bằng Kiosk Token chỉ đọc; khóa SL sau chốt (`409`).<br>• Bộ kiểm thử Chatbot `≥ 30` câu hỏi đạt độ chính xác `≥ 80%`; UAT tại **Xưởng may TBK** với dữ liệu ẩn danh PII (đủ vai trò, có biên bản UAT & xác nhận đơn vị).<br>• Quản lý dự án: bàn giao `v1.0` đúng `11/01/2027` (**56 ngày lịch / 40 ngày làm việc**), trong ngân sách **`32.712.900 VNĐ`**, `SPI` và `CPI ≥ 0,9` từ Sprint 3–8.<br>**Người chịu trách nhiệm ký nghiệm thu:** Nhà tài trợ (**ThS. Nguyễn Hữu Trung** – GVHD MAN104) & Đại diện **Xưởng may TBK**. |
| **Sản phẩm bàn giao** *(Project deliverables)* | • **Sản phẩm phần mềm:** Ứng dụng Web triển khai công khai trên Render + Tên miền `.com`, mã nguồn GitHub theo GitFlow (`v0.1`, `v0.2`, `v1.0`), tài liệu Swagger/OpenAPI, bộ dữ liệu seed & UAT ẩn danh PII, tài liệu SOP nội bộ cho AI, video demo `5–7` phút và hướng dẫn cài đặt.<br>• **Hồ sơ quản lý dự án (D01–D27):** Phát biểu bài toán, Tôn chỉ dự án, SOW, Phát biểu phạm vi (5 lớp AI), WBS/Gantt/EVM trên MS Project XML & Excel, Backlog/Burndown trên Jira (**TBK Scrum `TS`**), bộ test case & biên bản khảo sát/UAT. |
| **Các mốc chính** *(Milestones)* | • **Khởi động (Commencement):** `17/11/2026` — Bắt đầu dự án (Sprint 1).<br>• **M1 (`23/11/2026`):** Duyệt Phát biểu bài toán & Tôn chỉ dự án.<br>• **M2 (`30/11/2026`):** Lưu Baseline kế hoạch & Chốt bộ 6 sơ đồ Phân tích (Sprint 2 — *còn nợ 6 sơ đồ vẽ chuyển sang đầu Sprint 3*).<br>• **M3 (`07/12/2026`):** Chốt Prototype Figma & Thiết kế BE/DB/AI (Sprint 3).<br>• **M4 (`14/12/2026`):** Demo Increment 1 – Tag **`v0.1`** (E1–E3).<br>• **M5 (`21/12/2026`):** Thuyết trình giữa kỳ (`≥ 50%`) – Demo **`v0.2`** (E4–E6).<br>• **Làm bù (`26/12/2026` – Thứ Bảy) & M6 Code Freeze (`28/12/2026`):** Hoàn tất Code Mức Tốt (E7–E10).<br>• **Nghỉ lễ (`01/01/2027` – Thứ Sáu):** Nghỉ Tết Dương lịch (không tính ngày công).<br>• **M7 (`04/01/2027`):** Hoàn tất Testing (Manual + Auto Hộp trắng/Đen) & UAT tại Xưởng may TBK – Bản **`v1.0-rc`**.<br>• **Kết thúc (Completion – M8):** `11/01/2027` — Deploy Tên miền `.com` + Render, phát hành **`v1.0`**, nộp hồ sơ & bảo vệ. |
| **Ngân sách dự án** *(Project budget)* | **`32.712.900 VNĐ`** *(Nhân công thực tế 03 SV: `28.640.000`; Chi phí mua ngoài thực chi Render + Tên miền `.com` 25k + LLM + Thực địa: `1.099.000`; Công cụ: `0`; Dự phòng rủi ro 10%: `2.973.900`)*. |
| **Ngoài phạm vi** *(Project exclusions)* | Không làm: quản lý kho/nguyên phụ liệu (BOM)/mua hàng; QC phân loại mã lỗi/Pareto *(đề QL32-D — chỉ ghi 1 số SL lỗi tổng)*; IoT/cảm biến máy may *(đề QL32-M)*; kế toán tổng hợp/chấm công vân tay/BHXH/thuế/tăng ca; Mobile App Native; gửi Email/SMS/Zalo thật; tự huấn luyện mô hình ML; cho AI sửa đơn hàng/sản lượng/lương; đấu nối trực tiếp vào ERP sẵn có của xưởng. |
| **Các ràng buộc** *(Project constraints)* | Thời gian cố định **56 ngày lịch / 40 ngày làm việc** (`17/11/2026 – 11/01/2027`, gồm nghỉ `01/01/2027` & bù `26/12/2026`); nhân lực `03` sinh viên kiêm nhiệm `05` vai MAN104; chi phí tiền mặt mua ngoài **`1.099.000 VNĐ`**; bắt buộc triển khai Web công khai (Render + Tên miền `.com`), dùng LLM qua API (CommandCode), không commit API key lên GitHub và ẩn danh 100% PII khi UAT theo Luật Bảo vệ dữ liệu cá nhân 2025. |
| **Các phụ thuộc** *(Dependencies)* | Phụ thuộc vào tiến độ phối hợp khảo sát (Sprint 1) và bố trí UAT (Sprint 7) từ đại diện Xưởng may TBK; độ ổn định dịch vụ bên thứ ba (**CommandCode Provider API** và **Render**); sự đồng bộ liên tục giữa đặc tả `THONG-TIN-NGHIEP-VU.md`, GitHub, Jira (`TS`) và MS Project XML / Excel. |
| **Các giả định** *(Assumptions)* | Đại diện xưởng may hỗ trợ đúng lịch khảo sát & UAT; xưởng có Internet và thiết bị đầu cuối cơ bản (máy tính, điện thoại dùng Web Responsive, TV 16:9 nếu chiếu Kiosk); hạn mức token gói CommandCode (`3M/nửa ngày`, `6M/ngày`, `26M/tuần`) đủ cho dev, test `≥ 30` câu và demo/UAT; 03 thành viên đảm bảo đủ `4h/ngày` làm việc (`0%` quá tải). |
| **Rủi ro đã biết** *(Known risks)* | • **Sản lượng không nhập kịp thời** *(rủi ro đề bài)* → Form Mobile Web gọn nhẹ + cảnh báo "Chậm nhập SL giờ".<br>• **Đơn hàng biến động khi đang SX** *(rủi ro đề bài)* → Rule cho sửa hạn giao/SL (`≥` SL đã may) hoặc hủy bảo lưu SL tính lương.<br>• **Trễ vẽ 6 sơ đồ UML/DB từ Sprint 2 (đang thấy ở mốc `01/12/2026`: `SPI = 0,60`, `CPI = 0,95`)** → Hoàn tất bù ngay trong 2 ngày đầu Sprint 3.<br>• **Lỗi/timeout LLM, cold-start Render, lộ khóa/PII** → Bật gói Starter Always-on khi UAT/Demo, timeout `< 15s`, chặn `.env` qua `.gitignore`, ẩn danh PII trước UAT. |

---

## 3. Cách tiếp cận (Approach)

- **Áp dụng Scrum** (Scrum Guide 2020), tròn **56 ngày lịch / 40 ngày làm việc** (`17/11/2026 – 11/01/2027`), chia thành **08 Sprint × 1 tuần** (mỗi Sprint từ Thứ Ba tuần này đến hết Thứ Hai tuần sau). Mỗi Sprint gồm Sprint Planning đầu tuần (`≤ 1` giờ), Daily Scrum `15` phút, Sprint Review và Retrospective cuối tuần.
- **Lịch nghỉ lễ và làm bù cố định (đồng bộ MS Project XML & Excel):**
  - **Ngày nghỉ định kỳ:** Thứ Bảy và Chủ Nhật hằng tuần *(trừ Thứ Bảy làm bù)*.
  - **Ngày nghỉ lễ:** **Thứ Sáu, ngày `01/01/2027`** *(Tết Dương lịch — thuộc Sprint 7)*.
  - **Ngày làm bù:** **Thứ Bảy, ngày `26/12/2026`** *(thuộc Sprint 6 — bù đủ 1 ngày công cho ngày nghỉ `01/01/2027`)*.
- **Lộ trình chi tiết 08 Sprint (ánh xạ 06 giai đoạn):**
  - **Sprint 1 (`17/11 – 23/11/2026`, 5 ngày công) — GĐ 1 Khảo sát [ĐÃ XONG 100%]:** Khảo sát Ai (4 vai xưởng), quy trình thực tế, nghiệp vụ, biểu mẫu; lập Phát biểu bài toán, Tôn chỉ D01, SOW, Repo GitHub & Jira (**TBK Scrum `TS`**) → **Mốc M1 (`23/11`)**.
  - **Sprint 2 (`24/11 – 30/11/2026`, 5 ngày công) — GĐ 2 Phân tích [ĐẠT ~30,1% tới `01/12/2026`]:** Hoàn thiện đặc tả FR/NFR (tương tác / không tương tác), Phát biểu phạm vi, WBS 8 Sprints; cần hoàn tất gấp bộ 6 sơ đồ vẽ (*Use Case 2 cấp, Class, Activity, Sequence, ERD, RD*) ở đầu Sprint 3 để đóng **Mốc M2**.
  - **Sprint 3 (`01/12 – 07/12/2026`, 5 ngày công) — GĐ 3 Thiết kế [ĐANG CHẠY TỪ HÔM NAY `01/12`]:** Thiết kế Figma UI/UX (Desktop, Mobile `≥ 375px`, TV Kiosk `1920×1080`) + Thiết kế kiến trúc BE REST/Swagger, DB vật lý & Schema 7 Tools CommandCode → **Mốc M3 (`07/12`)**.
  - **Sprint 4 (`08/12 – 14/12/2026`, 5 ngày công) — GĐ 4 Code (Phần 1):** Code theo vai trò FE/BE/FULL (GitHub GitFlow + Jira `TS`): E1–E3 (Auth/RBAC + Cá nhân CN, Danh mục Mã hàng, Đơn hàng biến động, Kế hoạch chuyền); demo **`v0.1` (M4 – `14/12`)**.
  - **Sprint 5 (`15/12 – 21/12/2026`, 5 ngày công) — GĐ 4 Code (Phần 2):** Code E4–E6 (Sản lượng 2 tầng + chốt khóa `409`, 03 loại cảnh báo, Báo cáo NS VTI) + API CommandCode cho Chatbot; thuyết trình giữa kỳ, demo **`v0.2` (M5 – `21/12`)**.
  - **Sprint 6 (`22/12 – 28/12/2026`, 6 ngày công) — GĐ 4 Code (Phần 3):** Code E7 & mức Tốt E8–E10 (Chatbot Tool Calling `read-tools` + `acknowledge_alert`, Dashboard TV Kiosk `1920×1080`, Tính & chốt kỳ lương khoán) & ghép FE↔BE hoàn chỉnh; ***Làm bù Thứ Bảy `26/12/2026`*** → **Mốc M6 Code Freeze (`28/12`)**.
  - **Sprint 7 (`29/12/2026 – 04/01/2027`, 4 ngày công) — GĐ 5 Testing & UAT:** Manual Testing + Auto Testing (**Hộp trắng** Unit/Integration + **Hộp đen** API/E2E/≥ 30 câu test AI); nạp dữ liệu mẫu đã ẩn danh PII & chạy **UAT tại Xưởng may TBK** → **Mốc M7 (`04/01`)**. ***Nghỉ Tết Dương lịch: Thứ Sáu `01/01/2027`.***
  - **Sprint 8 (`05/01 – 11/01/2027`, 5 ngày công) — GĐ 6 Deploy & Đóng dự án:** Mua Tên miền `.com` (`25.000 VNĐ/năm`) + Hosting Render (Starter Web + Basic PostgreSQL), trỏ DNS/HTTPS/env, Smoke Test Production, Video demo `5–7` phút, hoàn thiện hồ sơ `D01–D27`, Tag **`v1.0`** & Bảo vệ **(M8 – `11/01/2027`)**.
- **Công cụ quản lý:** GitHub (GitFlow: `main`, `develop`, `feature/TS-*`, `release/*`, `hotfix/*`, PR có review, tag `v0.1/v0.2/v1.0`); Jira (**TBK Scrum `TS`**); MS Project XML/Excel (`Nhom12-TBK-WBS-Ke-Hoach-Chi-Phi-8-Sprints-QL32-W.xlsx`); Figma; Zalo, Google Meet.
- **Công nghệ dự kiến (chốt trong Sprint 3):** Front-end React/TypeScript (Responsive Mobile Web + TV Kiosk); Back-end Node.js (Express/NestJS + TypeScript); CSDL quan hệ PostgreSQL (`≥ 8` bảng); REST API (Swagger/OpenAPI); dịch vụ LLM qua **CommandCode Provider API**; triển khai trên **Render** + Tên miền `.com`.
- **Kiểm soát dự án:** Thay đổi phạm vi đi qua Hội đồng kiểm soát thay đổi (**CCB**: PM, Tech Lead, BA/QA, FE, Giảng viên); cập nhật tiến độ & Earned Value (`SPI`, `CPI`) cuối mỗi Sprint; rà soát sổ rủi ro mỗi Sprint; gửi báo cáo tuần cho giảng viên.

---

## 4. Vai trò và trách nhiệm (Roles and Responsibilities)

| Vai trò | Họ tên | Tổ chức / Vị trí (Organization / Position) | Liên hệ (Contact information) | Chữ ký |
|---|---|---|---|---|
| **Nhà tài trợ (Project Sponsor)** | ThS. Nguyễn Hữu Trung | Khoa CNTT – HUTECH, giảng viên học phần MAN104; duyệt tôn chỉ, ngân sách, thay đổi lớn; nghiệm thu cuối | `[ĐT]` / `[Email]` | |
| **Đại diện khách hàng (Customer)** | `[Họ tên Chủ xưởng]` | **Xưởng may TBK**, Chủ xưởng / Quản lý sản xuất; cung cấp quy trình, định mức, dữ liệu mẫu đã ẩn danh PII; góp ý Sprint Review; tham gia UAT và xác nhận nghiệm thu | `[ĐT]` / `[Email]` | |
| **Fullstack Developer, Developer (Tech Lead), QA/QC – Tester *(kiêm PM / SM)*** | **Đỗ Minh Trực** | Nhóm 12 TBK (`QL32-W`); PM/SM (GitHub, Jira `TS`, WBS/EVM), Tech Lead kiến trúc hệ thống, tích hợp Chatbot AI (CommandCode), DevOps (Render + Tên miền `.com`), Auto Test Hộp trắng & E2E (`128h`) | `[ĐT]` / `[Email]` | |
| **Backend Developer, Business Analyst / BA, QA/QC – Tester** | **Trần Ngô Trung Kiên** | Nhóm 12 TBK (`QL32-W`); Khảo sát xưởng, BA (FR/NFR, 6 sơ đồ phân tích, SOP), BE + CSDL PostgreSQL, REST API + Swagger, rule biến động đơn – chốt khóa SL – cảnh báo – lương khoán, Manual & Hộp đen QA + UAT ẩn danh PII (`124h`) | `[ĐT]` / `[Email]` | |
| **Frontend Developer, UI/UX Designer** | **Phan Quốc Bảo** | Nhóm 12 TBK (`QL32-W`); Prototype Figma UI/UX 5 vai trò (Desktop, Mobile Web `≥ 375px`, TV Kiosk `1920×1080`), code giao diện Frontend React/TS (E1–E10), biên tập Video demo 5–7 phút (`96h`) | `[ĐT]` / `[Email]` | |

---

## 5. Ký tên (Sign-off)

Chữ ký của mọi thành viên tham gia được ký trực tiếp vào cột **Chữ ký** ở bảng *Vai trò và trách nhiệm* phía trên.  
**Ngày duyệt:** `.../.../2026` – mốc **M1 (`23/11/2026`)**, Sprint 1.

---

## 6. Chú thích (Comments)

*(Nhận xét viết tay hoặc đánh máy của các bên liên quan nêu trên, nếu có.)*

- **Nhà tài trợ dự án:** `........................................................................................................................`
- **Đại diện khách hàng:** `........................................................................................................................`
- **Nhóm dự án:** `........................................................................................................................`
