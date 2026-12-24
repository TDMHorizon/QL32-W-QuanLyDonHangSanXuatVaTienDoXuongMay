# Thiết kế Kiến trúc Chatbot AI (CommandCode Provider API) — QL32-W

**Mã công việc Jira:** `TS-91` (`[V2][3.5] Kiến trúc Chatbot CommandCode Prompt/SOP/7 Tools (11–14/12 + OT)` — Epic `TS-74`)  
**Phụ trách:** Đỗ Minh Trực (Fullstack / Tech Lead)

## Danh mục tài liệu thiết kế

1. [`01-kien-truc-chatbot-commandcode.md`](01-kien-truc-chatbot-commandcode.md) — Kiến trúc AI Orchestrator, luồng 2 vòng Tool Calling, cấu hình CommandCode API (`timeout 15s`), ma trận phân quyền RBAC cứng 7 Tools × 5 vai, cơ chế Human-in-the-loop (`acknowledge_alert`) và thiết kế `chat_logs`.
2. [`02-system-prompt-va-sop-noi-bo.md`](02-system-prompt-va-sop-noi-bo.md) — Template System Prompt tiếng Việt chuẩn hóa + Bộ 05 tài liệu SOP nội bộ Xưởng may TBK (Biến động đơn, Khóa 409, 3 cảnh báo, Công thức VTI Solutions, Lương khoán).
3. [`03-tools-schema-7-tools.json`](03-tools-schema-7-tools.json) — File JSON Schema chuẩn OpenAI Function Calling (`type: "function"`) cho đủ 06 Read-tools và 01 Write-tool có xác nhận (`acknowledge_alert`), sẵn sàng import trực tiếp vào Backend Node.js/TypeScript.
4. [`04-bo-test-30-cau-chatbot.md`](04-bo-test-30-cau-chatbot.md) — Bộ 32 câu hỏi kiểm thử chất lượng AI phủ đủ 5 nhóm Lớp 5 (phục vụ kiểm thử `TS-111` Sprint 7, mục tiêu `≥ 80%` và `100%` nhóm Bảo mật/Vượt quyền).
