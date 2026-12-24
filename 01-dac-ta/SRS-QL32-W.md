# TÀI LIỆU ĐẶC TẢ YÊU CẦU PHẦN MỀM (SRS — IEEE 830)
## Dự án QL32-W: Website Quản lý Đơn hàng Sản xuất & Tiến độ Xưởng may tích hợp Chatbot AI

- **Đơn vị thực tế:** Xưởng may TBK | **Học phần:** Quản lý dự án CNTT (`MAN104` — HUTECH)
- **Nhóm thực hiện:** Nhóm 12 — TBK (**Đỗ Minh Trực**, **Trần Ngô Trung Kiên**, **Phan Quốc Bảo**)
- **Giảng viên hướng dẫn:** ThS. Nguyễn Hữu Trung | **Phiên bản:** `v1.0` (`19/12/2026` — Đã chốt Mốc M3)

---

## 1. Giới thiệu & Phạm vi hệ thống
- **Mục tiêu:** Số hóa toàn bộ quy trình nhận đơn hàng, lập kế hoạch chuyền/ca, nhập & chốt sản lượng 2 tầng, cảnh báo sớm tiến độ, báo cáo năng suất (VTI Solutions), tính lương khoán kỳ, hiển thị TV Kiosk xưởng và tra cứu qua Chatbot AI.
- **Tech Stack chính thức (chốt M3 `19/12/2026`):**
  - **Frontend:** React 18 + Vite + TypeScript + Tailwind CSS (Desktop `1440×900`, Mobile Web `≥ 375px`, TV Kiosk `1920×1080`).
  - **Backend:** Node.js + Express + TypeScript + Prisma ORM + Swagger/OpenAPI (`/api/v1`).
  - **Cơ sở dữ liệu:** PostgreSQL (17 bảng vật lý theo `TS-84` & `TS-89`).
  - **AI Chatbot:** OpenAI-compatible HTTP REST (`/chat/completions`), nạp 5 SOP nội bộ, timeout `< 15s` có fallback, ghi `chat_logs`.
  - **CI/CD & Hạ tầng:** GitHub Actions CI (`.github/workflows/ci.yml`) + Render (Web Starter + PostgreSQL Basic) + Tên miền `.com`.

## 2. Tác nhân hệ thống (05 vai trò RBAC + TV Kiosk)
1. **Admin:** Quản trị tài khoản/vai trò, mở khóa bản ghi sản lượng đã chốt (bắt buộc lý do audit khi kỳ lương chưa chốt), xem `chat_logs`.
2. **Giám đốc (Director):** Theo dõi tổng quan xưởng, báo cáo năng suất ngày/tuần, cảnh báo, duyệt/chốt kỳ lương khoán, dùng Chatbot AI (bao gồm xác nhận `acknowledge_alert`).
3. **Kế hoạch (Planner):** Quản lý Danh mục Mã hàng (SKU, NS định mức, đơn giá khoán), tạo & điều chỉnh biến động đơn hàng, lập kế hoạch gán mã hàng vào chuyền theo ngày + ca.
4. **Tổ trưởng (Line Leader):** Nhập sản lượng giờ cấp chuyền trên Mobile Web (`SL đạt chuẩn`, `SL lỗi tổng`, `Số CN`), phân bổ sản lượng công nhân cuối ca và bấm chốt khóa (`409`).
5. **Công nhân (Worker):** Truy cập trang **Cá nhân chỉ đọc** xem sản lượng ca và phiếu lương khoán của chính mình (cách ly tuyệt đối với người khác).
6. **TV Kiosk (Read-only Token):** Xác thực riêng qua `TV_KIOSK_TOKEN`, chỉ đọc tiến độ chuyền & cảnh báo nóng, tự làm mới `30–60s`.

## 3. Yêu cầu chức năng (10 Epic: E1–E10 / FR-01..FR-33)
- **E1 (Auth, RBAC & Cá nhân CN):** Đăng nhập JWT, phân quyền 5 vai, TV Kiosk Token, cổng Cá nhân Công nhân chỉ đọc.
- **E2 (Danh mục Mã hàng & Đơn hàng biến động):** CRUD SKU dùng chung; tạo đơn hàng; điều chỉnh biến động đơn `IN_PRODUCTION` (kiểm tra `orderedQty ≥ producedQty` trả `409` nếu nhỏ hơn, bắt buộc lý do audit, hủy đơn bảo lưu SL tính lương).
- **E3 (Chuyền, Ca & Kế hoạch):** Quản lý chuyền may, khung ca; gán mã hàng vào chuyền theo ngày + ca.
- **E4 (Sản lượng 2 tầng & Khóa 409):** Nhập SL giờ cấp chuyền + phân bổ SL công nhân cuối ca (khớp tổng ca); chốt xong khóa Tổ trưởng (`409`), chỉ Admin mở khóa có lý do.
- **E5 (Tiến độ & 03 Cảnh báo):** Quá hạn giao (`OVERDUE_ORDER`), Hụt kế hoạch ngày (`BEHIND_PLAN`), Chậm nhập SL giờ (`LATE_HOURLY_INPUT`).
- **E6 (Báo cáo Năng suất VTI):** `Giờ công = (Giờ KT − Giờ BĐ) × Số CN`; `Năng suất = SL đạt chuẩn / Giờ công`; `% Hiệu suất = NS thực tế / NS định mức`.
- **E7 (Chatbot AI + SOP):** Trả lời dựa trên CSDL thật + 5 SOP nội bộ, guardrail từ chối câu hỏi ngoài phạm vi & prompt injection.
- **E8 (Dashboard TV Kiosk 16:9):** Màn hình `1920×1080` auto-refresh `30–60s`.
- **E9 (Lương khoán kỳ):** `Σ(Đơn giá khoán × SL đạt chuẩn đã chốt)`, chốt kỳ khóa bất biến dữ liệu.
- **E10 (Chatbot Tool Calling):** 6 read-tools theo vai trò + duy nhất 1 write-tool `acknowledge_alert` yêu cầu xác nhận từ người dùng.

## 4. Yêu cầu phi chức năng (NFR-01..NFR-10)
- **Hiệu năng:** REST API `< 2s` (sau warm-up), Chatbot AI `< 15s` có cơ chế fallback an toàn.
- **Giao diện:** Desktop `1440×900`, Mobile Web Responsive `≥ 375px` (3 chạm cho Tổ trưởng), TV Kiosk `1920×1080`.
- **Bảo mật & PII:** Mật khẩu băm `bcrypt`, JWT 24h, không commit API key/file `.env` lên GitHub, ẩn danh 100% PII dữ liệu Xưởng may TBK khi UAT theo Luật Bảo vệ dữ liệu cá nhân 2025.
- **Chất lượng AI:** Bộ kiểm thử `≥ 30` câu hỏi đạt độ chính xác `≥ 80%`.

## 5. Giao diện API & Thiết kế Dữ liệu tham chiếu
- **Đặc tả OpenAPI 3.0 (`/api/v1`):** `04-thiet-ke-he-thong/api/openapi-v1.yaml` (Swagger UI tại `/api-docs`).
- **CSDL PostgreSQL 17 bảng:** `04-thiet-ke-he-thong/db/schema-postgresql-17-tables.sql` & `backend/prisma/schema.prisma`.
- **Kiến trúc Chatbot AI & 7 Tools:** `04-thiet-ke-he-thong/ai-chatbot/`.
- **Bộ sơ đồ UML & CSDL (`TS-80` → `TS-84`):** `05-so-do/`.
