-- =============================================================================
-- QL32-W — PostgreSQL Physical Schema (17 Tables)
-- Dự án: Website quản lý đơn hàng sản xuất & tiến độ xưởng may + Chatbot AI
-- Nhóm 12 — Xưởng may TBK | Jira: TS-89 (WBS 3.3)
-- =============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. roles
CREATE TABLE roles (
    id          SERIAL PRIMARY KEY,
    code        VARCHAR(32) NOT NULL UNIQUE, -- ADMIN, PLANNER, LINE_LEADER, DIRECTOR, WORKER
    name        VARCHAR(100) NOT NULL,
    description TEXT
);

-- 2. users
CREATE TABLE users (
    id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email         VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    full_name     VARCHAR(150) NOT NULL,
    phone         VARCHAR(30),
    is_active     BOOLEAN NOT NULL DEFAULT TRUE,
    created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. user_roles (N-N users <-> roles)
CREATE TABLE user_roles (
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    role_id INT  NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
    PRIMARY KEY (user_id, role_id)
);

-- 4. production_lines (Chuyền may)
CREATE TABLE production_lines (
    id             SERIAL PRIMARY KEY,
    code           VARCHAR(32) NOT NULL UNIQUE,
    name           VARCHAR(120) NOT NULL,
    leader_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    capacity_workers INT NOT NULL DEFAULT 20,
    is_active      BOOLEAN NOT NULL DEFAULT TRUE,
    created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. workers (Hồ sơ công nhân gắn user_id & chuyền hiện tại; ẩn danh PII khi UAT)
CREATE TABLE workers (
    id                 SERIAL PRIMARY KEY,
    worker_code        VARCHAR(32) NOT NULL UNIQUE,
    full_name          VARCHAR(150) NOT NULL,
    user_id            UUID UNIQUE REFERENCES users(id) ON DELETE SET NULL,
    production_line_id INT REFERENCES production_lines(id) ON DELETE SET NULL,
    is_active          BOOLEAN NOT NULL DEFAULT TRUE,
    created_at         TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. shifts (Khung ca làm việc)
CREATE TABLE shifts (
    id         SERIAL PRIMARY KEY,
    code       VARCHAR(32) NOT NULL UNIQUE, -- CA1, CA2
    name       VARCHAR(100) NOT NULL,
    start_time TIME NOT NULL,
    end_time   TIME NOT NULL,
    is_active  BOOLEAN NOT NULL DEFAULT TRUE
);

-- 7. products (Danh mục Mã hàng / SKU dùng chung)
CREATE TABLE products (
    id                    SERIAL PRIMARY KEY,
    sku                   VARCHAR(50) NOT NULL UNIQUE,
    name                  VARCHAR(200) NOT NULL,
    unit                  VARCHAR(30) NOT NULL DEFAULT 'Cái',
    standard_productivity NUMERIC(10, 2) NOT NULL CHECK (standard_productivity > 0), -- SP / giờ công
    unit_piece_rate       NUMERIC(12, 2) NOT NULL CHECK (unit_piece_rate >= 0),      -- VNĐ / SP đạt chuẩn
    description           TEXT,
    is_active             BOOLEAN NOT NULL DEFAULT TRUE,
    created_at            TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at            TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. piece_rates (Lịch sử hiệu lực đơn giá khoán theo mã hàng)
CREATE TABLE piece_rates (
    id             SERIAL PRIMARY KEY,
    product_id     INT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    rate_amount    NUMERIC(12, 2) NOT NULL CHECK (rate_amount >= 0),
    effective_from DATE NOT NULL,
    effective_to   DATE,
    note           TEXT,
    created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. orders (Đơn hàng sản xuất — hỗ trợ biến động & lý do audit)
CREATE TABLE orders (
    id                  SERIAL PRIMARY KEY,
    order_code          VARCHAR(50) NOT NULL UNIQUE,
    customer_name       VARCHAR(200) NOT NULL,
    order_date          DATE NOT NULL DEFAULT CURRENT_DATE,
    due_date            DATE NOT NULL,
    status              VARCHAR(32) NOT NULL DEFAULT 'NEW'
                        CHECK (status IN ('NEW', 'IN_PRODUCTION', 'COMPLETED', 'CANCELLED')),
    adjustment_reason   TEXT,
    created_by          UUID REFERENCES users(id) ON DELETE SET NULL,
    created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 10. order_items (Chi tiết mã hàng trong đơn)
CREATE TABLE order_items (
    id          SERIAL PRIMARY KEY,
    order_id    INT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    product_id  INT NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
    ordered_qty INT NOT NULL CHECK (ordered_qty > 0),
    produced_qty INT NOT NULL DEFAULT 0 CHECK (produced_qty >= 0),
    note        TEXT,
    UNIQUE (order_id, product_id)
);

-- 11. production_plans (Kế hoạch gán mã hàng vào chuyền theo ngày + ca)
CREATE TABLE production_plans (
    id                 SERIAL PRIMARY KEY,
    order_item_id      INT NOT NULL REFERENCES order_items(id) ON DELETE CASCADE,
    production_line_id INT NOT NULL REFERENCES production_lines(id) ON DELETE RESTRICT,
    shift_id           INT NOT NULL REFERENCES shifts(id) ON DELETE RESTRICT,
    plan_date          DATE NOT NULL,
    target_qty         INT NOT NULL CHECK (target_qty > 0),
    status             VARCHAR(32) NOT NULL DEFAULT 'PLANNED'
                       CHECK (status IN ('PLANNED', 'IN_PROGRESS', 'DONE', 'CANCELLED')),
    created_by         UUID REFERENCES users(id) ON DELETE SET NULL,
    created_at         TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (order_item_id, production_line_id, shift_id, plan_date)
);

-- 12. hourly_outputs (Sản lượng giờ cấp Chuyền — 2 tầng: SL đạt chuẩn + SL lỗi tổng + Số CN + Chốt/Unlock audit)
CREATE TABLE hourly_outputs (
    id                 SERIAL PRIMARY KEY,
    production_plan_id INT NOT NULL REFERENCES production_plans(id) ON DELETE CASCADE,
    slot_start         TIME NOT NULL,
    slot_end           TIME NOT NULL,
    good_qty           INT NOT NULL DEFAULT 0 CHECK (good_qty >= 0),
    defect_qty         INT NOT NULL DEFAULT 0 CHECK (defect_qty >= 0),
    worker_count       INT NOT NULL CHECK (worker_count > 0),
    status             VARCHAR(20) NOT NULL DEFAULT 'DRAFT'
                       CHECK (status IN ('DRAFT', 'CONFIRMED')),
    confirmed_by       UUID REFERENCES users(id) ON DELETE SET NULL,
    confirmed_at       TIMESTAMPTZ,
    unlocked_by        UUID REFERENCES users(id) ON DELETE SET NULL,
    unlocked_at        TIMESTAMPTZ,
    unlock_reason      TEXT,
    created_by         UUID REFERENCES users(id) ON DELETE SET NULL,
    created_at         TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at         TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 13. shift_worker_outputs (Phân bổ SL đạt chuẩn cuối ca theo từng Công nhân)
CREATE TABLE shift_worker_outputs (
    id                 SERIAL PRIMARY KEY,
    production_plan_id INT NOT NULL REFERENCES production_plans(id) ON DELETE CASCADE,
    worker_id          INT NOT NULL REFERENCES workers(id) ON DELETE RESTRICT,
    good_qty           INT NOT NULL DEFAULT 0 CHECK (good_qty >= 0),
    status             VARCHAR(20) NOT NULL DEFAULT 'DRAFT'
                       CHECK (status IN ('DRAFT', 'CONFIRMED')),
    confirmed_by       UUID REFERENCES users(id) ON DELETE SET NULL,
    confirmed_at       TIMESTAMPTZ,
    UNIQUE (production_plan_id, worker_id)
);

-- 14. alerts (3 nhóm cảnh báo: OVERDUE_ORDER, BEHIND_PLAN, LATE_HOURLY_INPUT)
CREATE TABLE alerts (
    id                 SERIAL PRIMARY KEY,
    alert_type         VARCHAR(32) NOT NULL
                       CHECK (alert_type IN ('OVERDUE_ORDER', 'BEHIND_PLAN', 'LATE_HOURLY_INPUT')),
    severity           VARCHAR(16) NOT NULL DEFAULT 'HIGH'
                       CHECK (severity IN ('LOW', 'MEDIUM', 'HIGH', 'CRITICAL')),
    title              VARCHAR(200) NOT NULL,
    message            TEXT NOT NULL,
    order_id           INT REFERENCES orders(id) ON DELETE CASCADE,
    production_line_id INT REFERENCES production_lines(id) ON DELETE CASCADE,
    status             VARCHAR(20) NOT NULL DEFAULT 'OPEN'
                       CHECK (status IN ('OPEN', 'ACKNOWLEDGED', 'RESOLVED')),
    acknowledged_by    UUID REFERENCES users(id) ON DELETE SET NULL,
    acknowledged_at    TIMESTAMPTZ,
    acknowledge_note   TEXT,
    created_at         TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 15. payroll_periods (Kỳ lương khoán — chốt cứng khóa sửa SL thuộc kỳ)
CREATE TABLE payroll_periods (
    id           SERIAL PRIMARY KEY,
    period_code  VARCHAR(32) NOT NULL UNIQUE,
    start_date   DATE NOT NULL,
    end_date     DATE NOT NULL,
    status       VARCHAR(20) NOT NULL DEFAULT 'DRAFT'
                 CHECK (status IN ('DRAFT', 'FINALIZED')),
    finalized_by UUID REFERENCES users(id) ON DELETE SET NULL,
    finalized_at TIMESTAMPTZ,
    created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 16. payroll_lines (Chi tiết lương khoán từng công nhân theo mã hàng trong kỳ)
CREATE TABLE payroll_lines (
    id                SERIAL PRIMARY KEY,
    payroll_period_id INT NOT NULL REFERENCES payroll_periods(id) ON DELETE CASCADE,
    worker_id         INT NOT NULL REFERENCES workers(id) ON DELETE RESTRICT,
    product_id        INT NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
    total_good_qty    INT NOT NULL DEFAULT 0 CHECK (total_good_qty >= 0),
    unit_piece_rate   NUMERIC(12, 2) NOT NULL CHECK (unit_piece_rate >= 0),
    total_amount      NUMERIC(14, 2) NOT NULL CHECK (total_amount >= 0),
    UNIQUE (payroll_period_id, worker_id, product_id)
);

-- 17. chat_logs (Nhật ký hội thoại Chatbot CommandCode + Tool Calling audit)
CREATE TABLE chat_logs (
    id              BIGSERIAL PRIMARY KEY,
    user_id         UUID REFERENCES users(id) ON DELETE SET NULL,
    user_role       VARCHAR(32) NOT NULL,
    user_message    TEXT NOT NULL,
    assistant_reply TEXT NOT NULL,
    tools_called    JSONB DEFAULT '[]'::jsonb,
    latency_ms      INT,
    is_fallback     BOOLEAN NOT NULL DEFAULT FALSE,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes phục vụ truy vấn tiến độ, cảnh báo & báo cáo năng suất
CREATE INDEX idx_orders_due_status ON orders(due_date, status);
CREATE INDEX idx_plans_date_line ON production_plans(plan_date, production_line_id);
CREATE INDEX idx_hourly_plan_status ON hourly_outputs(production_plan_id, status);
CREATE INDEX idx_alerts_status_type ON alerts(status, alert_type);
CREATE INDEX idx_chat_logs_user_created ON chat_logs(user_id, created_at DESC);
