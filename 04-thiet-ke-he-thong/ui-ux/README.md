# Thiết kế Giao diện UI/UX (Figma) — Dự án QL32-W

**Mã công việc Jira:**
- `TS-87` (`[V2][3.1] Figma Desktop UI/UX 9 màn` — Epic `TS-74`)
- `TS-88` (`[V2][3.2] Figma Mobile ≥375px + TV 1920×1080` — Epic `TS-74`)

**Phụ trách:** Phan Quốc Bảo (FE / UI-UX Designer)  
**Link Figma chính thức:** https://www.figma.com/design/Lfkov2ElS8FTzdUYTWJx0E

---

## 1. Hệ thống Thiết kế (Page `00 - Design System`)

| Hạng mục | Quy chuẩn áp dụng |
|---|---|
| **Phong cách** | Công nghiệp tối giản (App Shell, lưới 4px, viền hairline `#E4E4E7`, không dùng emoji) |
| **Bảng màu** | Nền `#F5F5F3`, Surface `#FFFFFF`, Accent chính Navy `#1B365D`; Ngữ nghĩa: `#059669` (Đạt), `#D97706` (Chú ý), `#DC2626` (Trễ/Khóa `409`); TV Kiosk nền tối `#09090B` / `#141417` |
| **Typography** | **Be Vietnam Pro** (UI tiếng Việt 100%) + **JetBrains Mono** (số liệu tabular, mã SKU/đơn, tiền lương) |
| **Local Variables** | `TBK Colors` (15 biến màu), `TBK Spacing` (thang 4px + border radius) & Reusable Components (`Button`, `Badge`) |

---

## 2. Danh sách 13 Màn hình & Route FE bàn giao

### 2.1. Desktop UI `1440×900` — Task `TS-87` (Page `01 - Desktop 1440×900 (WBS 3.1)`)

| # | Tên màn hình Figma | Route FE dự kiến | Vai trò chính |
|---|---|---|---|
| 1 | `01 - Đăng nhập` | `/login` | Tất cả 5 vai trò |
| 2 | `02 - Tổng quan` | `/dashboard` | Giám đốc, Kế hoạch, Admin |
| 3 | `03 - Danh mục Mã hàng` | `/products` | Kế hoạch, Admin |
| 4 | `04 - Đơn hàng & Biến động` | `/orders` | Kế hoạch, Admin |
| 5 | `05 - Kế hoạch sản xuất` | `/plans` | Kế hoạch, Giám đốc, Tổ trưởng |
| 6 | `06 - Chuyền & Ca` | `/lines-shifts` | Admin, Kế hoạch |
| 7 | `07 - Cảnh báo & Chatbot AI` | `/alerts` | Giám đốc, Kế hoạch, Tổ trưởng |
| 8 | `08 - Năng suất` | `/productivity` | Giám đốc, Kế hoạch |
| 9 | `09 - Lương khoán & Quản trị` | `/payroll`, `/admin` | Giám đốc, Admin |

### 2.2. Mobile Web `375×812` & TV Kiosk `1920×1080` — Task `TS-88` (Page `02 - Mobile & TV Kiosk (WBS 3.2)`)

| # | Tên màn hình Figma | Route FE dự kiến | Vai trò & Ghi chú |
|---|---|---|---|
| 10 | `M1 - Nhập SL giờ (375×812)` | `/m/hourly` | Tổ trưởng — chọn bậc thang 3 chạm, khóa `409` |
| 11 | `M2 - Phân bổ SL cuối ca (375×812)` | `/m/shift-allocation` | Tổ trưởng — đối soát tổng CN khớp tổng ca |
| 12 | `M3 - Cá nhân Công nhân (375×812)` | `/m/worker` | Công nhân — chỉ đọc SL ca & phiếu lương |
| 13 | `TV - Dashboard TV Kiosk (1920×1080)` | `/tv/board` | Kiosk Token chỉ đọc, 1 khung nhìn, auto-refresh 30–60s |

---

## 3. Ảnh chụp đại diện từ Figma

### Desktop — Tổng quan điều hành (`1440×900`)
![Desktop Dashboard](./screenshots/01-Desktop-Dashboard-1440x900.png)

### Mobile Web — Tổ trưởng nhập SL giờ (`375×812`)
![Mobile Nhập SL giờ](./screenshots/02-Mobile-Nhap-SL-Gio-375x812.png)

### Dashboard TV Kiosk (`1920×1080`)
![TV Kiosk 1920x1080](./screenshots/03-TV-Kiosk-1920x1080.png)
