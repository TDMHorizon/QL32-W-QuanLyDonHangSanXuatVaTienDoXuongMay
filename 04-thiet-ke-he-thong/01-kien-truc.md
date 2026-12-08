# Kiến trúc hệ thống (phác thảo)

## 1. Tổng quan

```text
[Trình duyệt FE] --REST/JSON--> [BE API + Swagger]
                                      |
                    +-----------------+------------------+
                    |                 |                  |
                 [CSDL]     [CommandCode Provider API]  [Job/rule cảnh báo]
```

- FE: UI theo role (Desktop + Mobile Web cho TT/CN), TV kiosk `1920×1080`, chat widget  
- BE: auth/RBAC + TV Kiosk Token, nghiệp vụ, aggregate báo cáo/lương, chat orchestration + SOP + tool execute (read-tools + `acknowledge_alert` có xác nhận)  
- LLM: HTTP tới CommandCode — **không** chạy CLI `cmd` trên Render cho user chat  

## 2. Triển khai

- Hosting & Tên miền: **Render** (Web Service Starter + PostgreSQL Basic) trỏ **tên miền riêng `.com`** (URL công khai chính thức)  
- Secret: `COMMAND_CODE_API_KEY`, `TV_KIOSK_TOKEN` (và chuỗi kết nối DB) qua env  
- Tách 1 service fullstack hay FE+BE riêng: chốt tại Sprint 3 (`01/12–07/12/2026`)  

## 3. Phân ranh giới FE / BE / FULL

| Lớp | Phụ trách | Chịu trách nhiệm |
|---|---|---|
| **BE / BA / QA** | Trần Ngô Trung Kiên | Schema, API, rule tiến độ/trễ/lương, seed + dữ liệu UAT ẩn danh Xưởng may TBK, Swagger, tool handlers, Manual & Hộp đen QA |
| **FE / UI-UX** | Phan Quốc Bảo | Prototype Figma, màn hình 5 vai trò, form, biểu đồ, TV layout, chat UI, video demo |
| **FULL / Tech Lead / QA** | Đỗ Minh Trực | Contract FE↔BE, LLM + prompt + tools, Auto Test Hộp trắng, deploy Render + tên miền `.com`, demo E2E, smoke test |

Chi tiết epic: `00-ke-hoach/PHAN-CONG-BE-FE-FULL.md`.
