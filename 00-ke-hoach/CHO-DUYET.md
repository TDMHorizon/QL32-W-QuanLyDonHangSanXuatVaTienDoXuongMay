# Checklist duyệt trước khi code (Đã chốt Mốc M3 — 19/12/2026)

Tick khi cả nhóm thống nhất. Nguồn sự thật: `THONG-TIN-NGHIEP-VU.md`.

## Phạm vi & mục tiêu
- [x] Mục tiêu đo được A+B+C (định tính; đo baseline/target khi khảo sát & UAT) — OK
- [x] In = MVP + mức Tốt như `01-dac-ta/05-pham-vi.md`
- [x] Out & ranh giới cắt rõ ràng (kho/NPL, QC Pareto, IoT, mobile native, email thật, AI sửa đơn/SL/lương…)
- [x] Lộ trình dữ liệu: seed mô phỏng Sprint 1–6 → nạp dữ liệu mẫu UAT ẩn danh PII tuần 7

## Nghiệp vụ
- [x] Vai: Admin / Kế hoạch / Tổ trưởng / Giám đốc + trang **Cá nhân chỉ đọc** cho Công nhân
- [x] Tách **Danh mục Mã hàng dùng chung** (lưu NS định mức & đơn giá khoán) khỏi chi tiết đơn (`order_items`)
- [x] Quy tắc biến động đơn `Đang sản xuất` (sửa hạn giao, SL mới ≥ SL đã may, hủy bảo lưu SL tính lương)
- [x] Kế hoạch theo ngày + ca; 1 mã hàng chia nhiều chuyền
- [x] Sản lượng 2 tầng: **SL giờ cấp chuyền** (`SL đạt chuẩn + SL lỗi tổng + số CN`) + **SL công nhân cuối ca** (khớp tổng ca)
- [x] Chốt → khóa Tổ trưởng; **Admin mở khóa kèm lý do** khi kỳ lương chưa chốt
- [x] 3 loại cảnh báo (quá hạn giao, hụt KH ngày, chậm nhập SL giờ); hiển thị in-app + TV + Chatbot
- [x] Công thức NS (giờ công = số giờ × số CN) + lương khoán đã thống nhất

## AI, NFR & triển khai
- [x] CommandCode Provider API (HTTP, không dùng CLI trên server chat)
- [x] Chatbot bám dữ liệu CSDL + **tài liệu SOP nội bộ**; bộ Read-tools theo vai + **1 Write-tool `acknowledge_alert` có xác nhận**
- [x] NFR định lượng: API < 2s, Chatbot < 15s, Mobile Web ≥ 375px cho TT/CN, TV `1920×1080` refresh `30–60s` dùng **Kiosk Token chỉ đọc**
- [x] Host Render (Web Starter + PostgreSQL Basic) + Tên miền `.com` (`25.000 VNĐ/năm` đầu); secret qua env

## Trích dẫn nguồn
- [x] Công thức NS đã ghi nguồn [VTI Solutions](https://vti-solutions.vn/cong-thuc-tinh-nang-suat-lao-dong/)
- [x] Mọi tham khảo ngoài đều có link trong file tương ứng / `99-tham-chieu/nguon-tham-khao.md`

## Phân công, GitFlow & Tech Stack chính thức (Q10 — ĐÃ CHỐT)
- [x] Bảo (FE/UI-UX), Kiên (BE/BA/QA), Trực (FULL/Tech Lead/QA) hiểu epic E1–E10, WBS V2-B (`17/11/2026 – 11/01/2027`: 56 ngày lịch / 42 ngày LV) và artifact bàn giao
- [x] Cả nhóm nắm quy ước nhánh `QUY-UOC-GITFLOW.md` (`main`, `develop`, `feature/TS-*`, `release/*`, `hotfix/*`)
- [x] **Q10 Tech Stack CHÍNH THỨC (chốt M3 ngày `19/12/2026`):**
  - **Frontend (`frontend/`):** React 18 + Vite + TypeScript + Tailwind CSS
  - **Backend (`backend/`):** Node.js 20+ + Express + TypeScript + Prisma ORM + Swagger (`swagger-ui-express`)
  - **Database:** PostgreSQL 16+ (17 bảng theo `TS-84` / `TS-89`)
  - **AI Chatbot:** CommandCode Provider API (`/provider/v1`, HTTP REST, timeout `< 15s`, fallback thân thiện)
  - **CI/CD & Deploy:** GitHub Actions CI + Render (Web Service + Static Site + PostgreSQL) + Tên miền `.com`

## Ký duyệt (Mốc M3 — `TS-92`)
| Vai | Họ và tên | Ngày | Đồng ý |
|---|---|---|---|
| FE / UI-UX | Phan Quốc Bảo | 19/12/2026 | Đã duyệt |
| BE / BA / QA | Trần Ngô Trung Kiên | 19/12/2026 | Đã duyệt |
| FULL (Tech Lead) / QA | Đỗ Minh Trực | 19/12/2026 | Đã duyệt |

Đã đủ duyệt Mốc **M3 (`TS-92`)** → Chính thức mở giai đoạn Code Sprint 4 (`E1–E3` & `TS-95/93/94/100`).
