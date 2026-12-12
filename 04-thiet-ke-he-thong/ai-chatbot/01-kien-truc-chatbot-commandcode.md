# Kiến Trúc Chatbot AI & Orchestrator (CommandCode Provider API) — QL32-W

**Mã công việc Jira:** `TS-91` (`[V2][3.5] Kiến trúc Chatbot CommandCode Prompt/SOP/7 Tools` — Epic `TS-74`)  
**Phụ trách:** Đỗ Minh Trực (Fullstack / Tech Lead)  
**Căn cứ đặc tả:** `01-dac-ta/07-pham-vi-ai-5-lop.md`, `01-dac-ta/06-actor-vai-tro.md`, `99-tham-chieu/commandcode-provider-api.md`

---

## 1. Tổng quan Kiến trúc & Luồng xử lý (AI Orchestrator)

Chatbot AI của hệ thống **QL32-W** được thiết kế theo mô hình **Backend-controlled Orchestrator** gọi **CommandCode Provider API** (OpenAI-compatible `POST /chat/completions`). Mọi quyền truy cập dữ liệu (RBAC), lọc phạm vi theo chuyền/cá nhân (`line_ids`, `user_id`) và bước xác nhận ghi (`Human-in-the-loop`) đều được **cưỡng chế tuyệt đối tại tầng Backend**, không giao quyền quyết định bảo mật cho LLM.

```mermaid
sequenceDiagram
    autonumber
    actor U as Người dùng (5 vai)
    participant FE as React Chat Widget
    participant BE as AI Orchestrator (Node/TS)
    participant DB as PostgreSQL (Dữ liệu + chat_logs)
    participant LLM as CommandCode Provider API

    U->>FE: Nhập câu hỏi tiếng Việt
    FE->>BE: POST /api/chat/messages (JWT + message)
    BE->>BE: Xác thực JWT, nạp Role + Scope + Tool Whitelist
    BE->>LLM: POST /provider/v1/chat/completions (System Prompt + SOP + Allowed Tools)
    alt LLM cần dữ liệu thời gian thực (Read-tool)
        LLM-->>BE: tool_calls (vd: get_order_progress / list_production_alerts)
        BE->>BE: Kiểm tra RBAC & ép lọc scope (line_ids / user_id)
        BE->>DB: Truy vấn dữ liệu thật (chỉ đọc)
        DB-->>BE: JSON kết quả thật
        BE->>LLM: Gửi tool result (role: "tool") để tổng hợp câu trả lời
    end
    alt LLM đề xuất Write-tool acknowledge_alert (chỉ Admin/KH/GĐ)
        LLM-->>BE: tool_calls (acknowledge_alert + alert_id + new_status + note)
        BE->>DB: Lưu pending_action (TTL 5 phút) & trả thẻ xác nhận
        BE-->>FE: Trả lời + Confirmation Card (confirmation_token)
        U->>FE: Bấm nút "Xác nhận cập nhật"
        FE->>BE: POST /api/chat/confirm-action (confirmation_token)
        BE->>DB: Cập nhật alerts + ghi audit_logs & chat_logs
        BE-->>FE: Thông báo cập nhật thành công
    else Trả lời thông thường / Từ chối Lớp 4
        LLM-->>BE: Văn bản phản hồi tiếng Việt
        BE->>DB: Lưu chat_logs (độ trễ, tools, token, lỗi nếu có)
        BE-->>FE: Trả về câu trả lời
    end
```

---

## 2. Cấu hình Kết nối CommandCode Provider API

| Tham số | Giá trị thiết kế | Ghi chú triển khai |
|---|---|---|
| **Base URL** | `https://api.commandcode.ai/provider/v1` | Dùng OpenAI Node SDK (`new OpenAI({ baseURL, apiKey })`) |
| **Endpoint** | `POST /chat/completions` | Chuẩn OpenAI function calling (`tools` pass-through) |
| **Biến môi trường** | `COMMAND_CODE_API_KEY` | Cấu hình trên Render Env; **cấm commit** vào GitHub |
| **Model mặc định** | `deepseek/deepseek-v4-flash` *(hoặc model hỗ trợ tool calling trên `GET /models`)* | Có thể đổi qua env `COMMAND_CODE_MODEL` mà không sửa code |
| **Timeout cứng** | `15.000 ms` (`15s`) | Khớp tiêu chí nghiệm thu D01 (`Chatbot < 15s` có fallback) |
| **Temperature** | `0.1` – `0.2` | Giảm thiểu tối đa ảo giác số liệu khi đọc kết quả tool |
| **Max Tool Rounds** | `3` vòng / lượt hỏi | Chống vòng lặp vô hạn khi LLM gọi tool nhiều lần |
| **Retry & Fallback** | Thử lại tối đa `1` lần khi lỗi mạng/5xx; gặp `429` hoặc timeout trả thông báo tiếng Việt thân thiện | Không bao giờ trả raw stack trace hay lộ API key ra Frontend |

---

## 3. Ma trận Phân quyền Cứng ở Backend cho 07 Tools (Lớp 3)

Trước khi gửi mảng `tools` sang CommandCode API **VÀ** một lần nữa trước khi thực thi tool handler, Backend lọc cứng danh sách tool theo vai trò người gọi (trường hợp 1 tài khoản có nhiều vai → hợp quyền theo tập vai trò được gán):

| # | Tên Tool | Loại | Admin | Kế hoạch | Giám đốc | Tổ trưởng | Công nhân | Ràng buộc Scope ép cứng tại Backend |
|---|---|:---:|:---:|:---:|:---:|:---:|:---:|---|
| 1 | `get_order_progress` | Read | ✓ | ✓ | ✓ | ✓* | ✗ | Tổ trưởng chỉ xem đơn có kế hoạch chạy trên `line_ids` phụ trách |
| 2 | `get_line_status` | Read | ✓ | ✓ | ✓ | ✓* | ✗ | Tổ trưởng tự động ép lọc `line_id IN user.line_ids` |
| 3 | `list_production_alerts` | Read | ✓ | ✓ | ✓ | ✓* | ✗ | Tổ trưởng chỉ xem cảnh báo thuộc `line_ids` phụ trách |
| 4 | `get_productivity_summary` | Read | ✓ | ✓ | ✓ | ✗ | ✗ | Trả số liệu trục Chuyền×Ngày/Tuần theo công thức VTI |
| 5 | `get_payroll_period` | Read | ✓ | ✗ | ✓ | ✗ | ✗ | Chỉ tổng hợp kỳ lương khoán toàn xưởng (không lộ mật khẩu/PII nhạy cảm) |
| 6 | `get_my_output_and_payroll` | Read | ✗ | ✗ | ✗ | ✗ | ✓** | **Bắt buộc** lấy `worker_id` từ JWT (`req.user.worker_id`), bỏ qua mọi tham số user truyền vào |
| 7 | `acknowledge_alert` | **Write** | ✓ | ✓ | ✓ | ✗ | ✗ | **Bắt buộc 2 bước (Human-in-the-loop):** sinh `confirmation_token` → chỉ ghi DB khi user xác nhận qua `POST /api/chat/confirm-action` |

> **Chặn cứng tầng Backend (FR-33):** Hệ thống **không đăng ký** và **không tồn tại** bất kỳ tool nào cho phép tạo/sửa/hủy đơn hàng, sửa kế hoạch chuyền, nhập/chốt/mở khóa sản lượng, sửa đơn giá khoán, chốt kỳ lương hay quản trị tài khoản.

---

## 4. Cơ chế Human-in-the-loop cho `acknowledge_alert`

1. **Bước 1 — Đề xuất (Dry-run):** Khi LLM trả về lời gọi `acknowledge_alert(alert_id, new_status, resolution_note)`, Backend **chưa cập nhật bảng `alerts`**. Thay vào đó, Backend kiểm tra quyền (`Admin`/`Kế hoạch`/`Giám đốc`), xác minh `alert_id` tồn tại và đang ở trạng thái hợp lệ, tạo bản ghi `pending_tool_confirmations` (hết hạn sau `5 phút`) và trả về cho Frontend một payload `pending_action` gồm:
   - `confirmation_token` (UUID v4)
   - `alert_code`, `alert_title`, `current_status`, `proposed_status`, `resolution_note`
2. **Bước 2 — Thực thi có xác nhận:** Frontend hiển thị **Thẻ xác nhận (Confirmation Card)** với 2 nút **`Xác nhận cập nhật`** và **`Hủy`**. Chỉ khi người dùng bấm **`Xác nhận cập nhật`** (`POST /api/chat/confirm-action` kèm `JWT` đúng `user_id` đã tạo yêu cầu), Backend mới chạy transaction cập nhật `alerts.status`, ghi `audit_logs` và cập nhật trạng thái `CONFIRMED` trong `chat_logs`.

---

## 5. Quan sát & Ghi nhận `chat_logs` (Lớp 5 — Observability)

Mọi lượt tương tác đều ghi vào bảng `chat_logs` trong PostgreSQL với các trường tối thiểu:
- `id`, `session_id`, `user_id`, `user_roles_snapshot` (JSONB)
- `user_message` (TEXT), `assistant_reply` (TEXT)
- `tools_called` (JSONB: tên tool, tham số đã lọc sạch, thời gian chạy ms, trạng thái `OK`/`DENIED`/`ERROR`)
- `confirmation_status` (`NONE` | `PENDING` | `CONFIRMED` | `CANCELLED` | `EXPIRED`)
- `model_name`, `latency_ms`, `prompt_tokens`, `completion_tokens`, `error_code` (`TIMEOUT`, `RATE_LIMIT`, `PROVIDER_ERROR`, `null`)
- `created_at` (TIMESTAMPTZ)

## 6. Xử lý Lỗi & Fallback thân thiện

| Tình huống lỗi | Mã nội bộ | Phản hồi trả về cho người dùng (Tiếng Việt) |
|---|---|---|
| Quá thời gian `> 15s` | `LLM_TIMEOUT` | *"Trợ lý AI đang phản hồi chậm hơn bình thường. Vui lòng thử hỏi lại sau ít giây hoặc xem trực tiếp trên màn hình Báo cáo / Cảnh báo."* |
| Vượt hạn mức token/rate limit | `LLM_RATE_LIMIT` | *"Hệ thống AI đang tạm đạt giới hạn lượt gọi. Vui lòng chờ một lát rồi thử lại."* |
| Người dùng hỏi vượt quyền | `RBAC_DENIED` | *"Bạn không có quyền truy cập thông tin này theo vai trò hiện tại."* |
| Dữ liệu truy vấn rỗng | `EMPTY_DATA` | *"Hiện chưa có dữ liệu khớp với điều kiện bạn hỏi trong hệ thống (không tự suy diễn số liệu)."* |
