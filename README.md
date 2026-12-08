# QL32-W — Quản lý đơn hàng sản xuất & tiến độ xưởng may + chatbot AI

Đồ án MAN104 — Quản lý dự án công nghệ thông tin. Đề **94 / QL32-W**.

## Thông tin nhanh

| Hạng mục | Nội dung |
|---|---|
| Mục tiêu sản phẩm | MVP + mức Tốt |
| Nền tảng | Web app FE + BE API |
| Hosting & Tên miền | Render (Web Starter + PostgreSQL Basic) + Tên miền riêng `.com` (`25.000 VNĐ/năm` đầu) |
| Đơn vị khảo sát / UAT | **Xưởng may TBK** (`Dữ liệu & thực tế:` Seed mô phỏng Sprint 1–6 → Dữ liệu UAT xưởng thật đã ẩn danh PII ở Sprint 7) |
| Thời gian thực hiện | **`17/11/2026 – 11/01/2027`** (**56 ngày lịch / 40 ngày làm việc**, **8 Sprints — 6 Giai đoạn**) |
| LLM | CommandCode Provider API |
| Nhóm 12 — Kỹ thuật | **Đỗ Minh Trực** (Fullstack / Tech Lead / QA-QC) · **Phan Quốc Bảo** (Frontend / UI-UX) · **Trần Ngô Trung Kiên** (Backend / BA / QA-QC) |

## Cấu trúc tài liệu

- `00-ke-hoach/` — Cổng 0 nghiệp vụ, phân công BE–FE–FULL, quy ước GitFlow, checklist duyệt
- `01-dac-ta/` — Ý tưởng, FR/NFR, phạm vi, actor, 5 lớp AI, màn hình & demo
- `02-ho-so-qlda/` — Hồ sơ quản lý dự án MAN104 (Phát biểu bài toán, D01 Tôn chỉ dự án, SOW, WBS & Dự toán 8 Sprints Excel…)
- `04-thiet-ke-he-thong/` — Kiến trúc, API dự kiến, thực thể CSDL (không chuẩn hóa)
- `99-tham-chieu/` — Trích đề QL32-W, CommandCode, **danh mục nguồn + quy tắc trích dẫn**

## Nguồn sự thật

Mọi quyết định nghiệp vụ lấy từ [`00-ke-hoach/THONG-TIN-NGHIEP-VU.md`](00-ke-hoach/THONG-TIN-NGHIEP-VU.md).

Trước khi code: tick [`00-ke-hoach/CHO-DUYET.md`](00-ke-hoach/CHO-DUYET.md).

## Quy tắc trích dẫn (bắt buộc)

Mọi tham khảo bên ngoài **phải có link nguồn** — xem [`99-tham-chieu/nguon-tham-khao.md`](99-tham-chieu/nguon-tham-khao.md).

Công thức năng suất: [VTI Solutions](https://vti-solutions.vn/cong-thuc-tinh-nang-suat-lao-dong/).

## Phân công & Quy ước GitHub (GitFlow)

- Phân công vai trò kỹ thuật: [`00-ke-hoach/PHAN-CONG-BE-FE-FULL.md`](00-ke-hoach/PHAN-CONG-BE-FE-FULL.md)
- Quy ước nhánh GitFlow (`main`, `develop`, `feature/*`, `release/*`, `hotfix/*` & tag `v0.1/v0.2/v1.0`): [`00-ke-hoach/QUY-UOC-GITFLOW.md`](00-ke-hoach/QUY-UOC-GITFLOW.md)

## Theo dõi công việc (Jira)

- Project Scrum: **TBK Scrum** (`TS`) trên Atlassian.
- Commit / branch / PR phải chứa key dạng `TS-…` để Development panel nhận repo và liên kết issue.

## Lưu ý

- Stack FE/BE/DB định hướng: Node.js / TypeScript + PostgreSQL (chốt chi tiết trước Sprint 4 code).
- Không commit API key CommandCode; dùng env trên Render.
- Hồ sơ khởi tạo, phát biểu bài toán, SOW, WBS 8 Sprints & dự toán thực tế (`MSProject-WBS-8-Sprints-QL32-W.xml` / `.xlsx`) lưu trong `02-ho-so-qlda/`.
