# Phân công BE — FE — FULL (Nhóm 12 — Xưởng may TBK)

## 1. Vai trò người & Đơn giá dự toán (WBS 8 Sprints)

| Luồng | Họ và tên | Vai trò chính thức | Trách nhiệm học phần / kỹ thuật | Giờ kế hoạch & Đơn giá thị trường |
|---|---|---|---|---|
| **FE / UI-UX** | **Phan Quốc Bảo** | Frontend Developer, UI/UX Designer | Thiết kế Figma UI/UX 5 vai trò (Desktop + Mobile ≥ 375px + TV `1920×1080`), code giao diện FE toàn bộ Epic E1–E10, biên tập video demo 5–7 phút | `96h` @ `75.000 VNĐ/h` = `7.200.000 VNĐ` |
| **BE / BA / QA** | **Trần Ngô Trung Kiên** | Backend Developer, Business Analyst/BA, QA/QC – Tester | Khảo sát Xưởng may TBK (AI, thực tế, biểu mẫu), đặc tả FR/NFR, bộ 6 sơ đồ phân tích (Use Case 2 cấp, Activity, Sequence, Class, ERD, RD), code Backend API + Swagger + DB PostgreSQL, kiểm thử Manual & Hộp đen + UAT ẩn danh PII | `124h` @ `80.000 VNĐ/h` = `9.920.000 VNĐ` |
| **FULL / Lead / QA** | **Đỗ Minh Trực** | Fullstack Developer, Developer (Tech Lead), QA/QC – Tester | Tech Lead kiến trúc & PM/SM (GitHub GitFlow, Jira `TS`, WBS MS Project/Excel), thiết kế & tích hợp AI Chatbot CommandCode + SOP + Tool calling, ghép FE↔BE & TV Kiosk, Unit/Auto Testing (Hộp trắng) & CI/CD, Deploy Render + Tên miền `.com` | `128h` @ `90.000 VNĐ/h` = `11.520.000 VNĐ` |

> **Khung thời gian & tổng lực:** **`17/11/2026 – 11/01/2027`** (**56 ngày lịch / 40 ngày làm việc** — làm part-time 4h/ngày, nghỉ Tết Dương lịch 01/01/2027, làm bù Thứ Bảy 26/12/2026). Tổng `348 giờ` thực hiện (`72,5%` công suất tối đa `480h`, 0% quá tải). Nguồn chi tiết từng đầu việc & ngày công: [`02-ho-so-qlda/Nhom12-TBK-WBS-Ke-Hoach-Chi-Phi-8-Sprints-QL32-W.xlsx`](../02-ho-so-qlda/Nhom12-TBK-WBS-Ke-Hoach-Chi-Phi-8-Sprints-QL32-W.xlsx) và [`02-ho-so-qlda/MSProject-WBS-8-Sprints-QL32-W.xml`](../02-ho-so-qlda/MSProject-WBS-8-Sprints-QL32-W.xml).

## 2. Định nghĩa ownership

- **Kiên (BE / BA / QA):** Tài liệu khảo sát, FR/NFR & 6 sơ đồ UML/CSDL; CSDL ≥ 8 bảng (~14 bảng khái niệm), REST + Swagger, auth/RBAC + TV Kiosk Token, rule biến động đơn – tiến độ – 3 loại cảnh báo – năng suất – lương khoán, khóa/mở khóa SL có audit, seed + dữ liệu UAT ẩn danh, handler read-tools & `acknowledge_alert`, chat log API, Test Case Hộp đen & điều phối UAT tại Xưởng may TBK.
- **Bảo (FE / UI-UX):** Prototype Figma FE UI/UX; Layout theo role (Desktop cho KH/GD/Admin, Mobile Web `≥ 375px` cho TT/CN), CRUD danh mục mã hàng & đơn, nhập SL giờ chuyền + phân bổ SL ca công nhân, báo cáo, TV kiosk `1920×1080`, trang Cá nhân Công nhân, chat widget (có xác nhận write-tool), quay dựng video demo 5–7 phút.
- **Trực (FULL / Tech Lead / QA):** Quản trị GitHub GitFlow (`TS-…`), Jira `TBK Scrum (TS)`, MS Project / EVM; ghép FE↔BE, contract API, tài liệu SOP nội bộ + LLM CommandCode Provider API + prompt + tool orchestration, kiểm thử tự động Hộp trắng (Unit/Integration/API test + ≥ 30 câu test AI), deploy Render + trỏ tên miền `.com` (`25.000 VNĐ/năm` đầu), smoke E2E.

## 3. Ma trận epic

| Epic | Nội dung | BE | FE | FULL |
|---|---|---|---|---|
| E1 | Auth, RBAC & Cá nhân CN | Schema user/role/worker, login, Kiosk Token | Login, route theo role, trang Cá nhân CN | Wiring session/JWT, account demo |
| E2 | Danh mục Mã hàng & Đơn hàng | CRUD SKU + đơn + rule biến động đơn đang SX | Danh mục SKU, form/list đơn, modal biến động | Seed + kiểm thử rule biến động |
| E3 | Chuyền, Ca & Kế hoạch | Lines/shifts/plans API | UI danh mục chuyền/ca & lập KH | Ràng buộc E2↔E3 |
| E4 | SL giờ chuyền & SL ca công nhân | Ghi nhận SL giờ + phân bổ ca + chốt/unlock audit | Form mobile bậc thang mã→đơn + chốt ca + modal unlock | Kiểm thử khóa 409 & đối soát ca |
| E5 | Tiến độ & 3 loại cảnh báo | Rule quá hạn / hụt KH / chậm nhập SL giờ + alerts API | Trung tâm cảnh báo & badge | Đồng bộ lên TV + chatbot |
| E6 | Báo cáo năng suất | Aggregate giờ công (`giờ × số CN`) & NS | Chart/table ngày–tuần & lọc | Đối soát công thức VTI |
| E7 | Chatbot Q&A + SOP | Context endpoints + `chat_logs` | Chat panel | CommandCode + nạp SOP + guardrail |
| E8 | Dashboard TV (Tốt) | `GET /tv/board` (auth Kiosk Token) | Kiosk `1920×1080` auto-refresh `30–60s` | URL TV mode trên Render |
| E9 | Lương khoán (Tốt) | Đơn giá SKU + tính/chốt kỳ lương (khóa SL kỳ) | Màn hình kỳ lương + phiếu lương CN | Đối soát với SL công nhân ca |
| E10 | Tool calling qua API (Tốt) | Read handlers + `acknowledge_alert` handler | Thẻ xác nhận thao tác trên chat | Orchestrator + human-in-the-loop + audit |

## 4. Backlog nhập (user story rút gọn — ước lượng chi tiết theo giờ & chi phí tại `02-ho-so-qlda/Nhom12-TBK-WBS-Ke-Hoach-Chi-Phi-8-Sprints-QL32-W.xlsx`)

- **E1** As user/công nhân, I want đăng nhập đúng vai (và xem trang Cá nhân chỉ đọc nếu là CN) so that dữ liệu được phân quyền chặt.  
- **E2** As Kế hoạch, I want quản lý Danh mục Mã hàng dùng chung và Đơn hàng (có điều chỉnh biến động hợp lệ) so that dữ liệu sản xuất chuẩn hóa.  
- **E3** As Kế hoạch, I want gán mã hàng vào chuyền theo ngày+ca so that tổ trưởng biết mục tiêu ca.  
- **E4** As Tổ trưởng, I want nhập SL giờ cấp chuyền trên điện thoại và phân bổ SL công nhân cuối ca rồi bấm chốt khóa so that tiến độ & lương khớp nhau.  
- **E5** As Giám đốc/KH, I want nhận cảnh báo đơn quá hạn, hụt KH ngày và chậm nhập SL giờ so that xử lý kịp ngay trong ca.  
- **E6** As Giám đốc, I want xem báo cáo NS chuyền ngày/tuần theo giờ công thực tế so that cân chuyền hiệu quả.  
- **E7** As user, I want hỏi chatbot về tiến độ và quy chế SOP so that tra cứu tức thời.  
- **E8** As xưởng, I want màn hình TV `1920×1080` mở bằng Kiosk Token chỉ đọc so that cả chuyền theo dõi an toàn.  
- **E9** As Giám đốc/CN, I want chốt kỳ lương khoán và xem phiếu lương cá nhân so that minh bạch thu nhập.  
- **E10** As Giám đốc/KH, I want chatbot gọi read-tools và cập nhật trạng thái cảnh báo (có bước xác nhận) so that thao tác nghiệp vụ nhanh qua hội thoại.  

## 5. Artifact bàn giao giữa các luồng

| Từ → Sang | Artifact |
|---|---|
| BE / BA (Kiên) → FE, FULL | Tài liệu khảo sát Xưởng may TBK, đặc tả FR/NFR, bộ 6 sơ đồ phân tích, Swagger + ví dụ JSON + mã lỗi (`409` khi sửa bản ghi đã chốt hoặc SL ca lệch tổng) |
| FE / UI-UX (Bảo) → BE, FULL | Prototype Figma UI/UX 5 vai trò (Desktop + Mobile `375px` + TV `1920×1080`) + danh sách route + Video demo 5–7 phút |
| FULL / Tech Lead (Trực) → cả nhóm | GitHub/Jira (`TS-…`), URL Render + tên miền `.com`, tài khoản demo đủ 5 vai, Kiosk Token mẫu, checklist smoke E2E & test AI tự động |
| FULL / Tech Lead (Trực) → BE (Kiên) | Tài liệu SOP nội bộ + schema read-tools & `acknowledge_alert` |
| BE / QA (Kiên) → FULL (Trực) | Seed script + bộ dữ liệu UAT ẩn danh PII + biên bản Test Case Hộp đen & UAT |

## 6. Lộ trình 8 Sprints — 6 Giai đoạn (`17/11/2026 – 11/01/2027`, 56 ngày lịch / 40 ngày làm việc)

- **Sprint 1 (`17/11–23/11/2026`, 5 ngày công — GĐ 1. Khảo sát):** Khảo sát Xưởng may TBK (AI, thực tế, quy trình nghiệp vụ, biểu mẫu) + lập GitHub/Jira `TS`/WBS & Tôn chỉ dự án.  
- **Sprint 2 (`24/11–30/11/2026`, 5 ngày công — GĐ 2. Phân tích):** Chốt FR (tương tác), NFR (không tương tác) + bộ 6 sơ đồ phân tích hệ thống (Use Case 2 cấp, Activity, Sequence, Class, ERD, RD).  
- **Sprint 3 (`01/12–07/12/2026`, 5 ngày công — GĐ 3. Thiết kế):** Thiết kế Figma FE UI/UX 5 vai trò + Thiết kế chi tiết BE/CSDL/AI + Ký duyệt Cổng `CHO-DUYET.md`.  
- **Sprint 4 (`08/12–14/12/2026`, 5 ngày công — GĐ 4. Code Phần 1):** Code E1–E3 (Auth/RBAC, Danh mục Mã hàng & Đơn hàng biến động, Chuyền & Kế hoạch) trên GitFlow & Jira `TS`.  
- **Sprint 5 (`15/12–21/12/2026`, 5 ngày công — GĐ 4. Code Phần 2):** Code E4–E6 (Sản lượng 2 tầng, 3 Cảnh báo, Báo cáo Năng suất VTI) + API CommandCode cho Chatbot.  
- **Sprint 6 (`22/12–28/12/2026`, 6 ngày công — GĐ 4. Code Phần 3, gồm ngày làm bù T7 `26/12/2026`):** Code E7–E10 (Chatbot Tool Calling, Dashboard TV Kiosk, Lương khoán) & ghép FE↔BE hoàn chỉnh.  
- **Sprint 7 (`29/12/2026–04/01/2027`, 4 ngày công — GĐ 5. Testing & UAT, nghỉ Tết Dương lịch `01/01/2027`):** Manual Testing + Auto Testing (Hộp trắng Unit/API & Hộp đen + ≥ 30 câu test AI) + Nạp dữ liệu mẫu ẩn danh PII & UAT tại Xưởng may TBK.  
- **Sprint 8 (`05/01–11/01/2027`, 5 ngày công — GĐ 6. Deploy & Đóng dự án):** Mua tên miền `.com` (`25.000 VNĐ/năm` đầu) + cấu hình SSL/Hosting Render, quay Video demo 5–7 phút, hoàn thiện hồ sơ D01–D27, phát hành `Tag v1.0` & Bảo vệ.  

## 7. Kiểm soát rủi ro kỹ thuật & nghiệp vụ

- **Sản lượng không nhập kịp thời:** Cảnh báo tự động "Chậm nhập SL giờ" trên Web/TV + giao diện Mobile Web gọn nhẹ cho Tổ trưởng.  
- **Đơn hàng biến động:** Cho sửa hạn giao & SL đặt (`≥ SL đã may`) hoặc hủy đơn có bảo lưu SL tính lương kèm lý do audit.  
- **Nhập nhầm rồi lỡ bấm Chốt:** Admin có chức năng mở khóa kèm lý do trước khi kỳ lương chốt.  
- **LLM lỗi key / timeout (> 15s) / rate limit:** FULL cấu hình timeout và trả thông báo fallback thân thiện.  
- **Scope creep:** Mọi thay đổi phải cập nhật qua `00-ke-hoach/THONG-TIN-NGHIEP-VU.md`.  
