import fs from 'fs';
import path from 'path';
import { prisma } from '../lib/prisma';
import { AuthUser } from '../middleware/auth';

const SOP_PATH = path.resolve(
  __dirname,
  '../../../04-thiet-ke-he-thong/ai-chatbot/02-system-prompt-va-sop-noi-bo.md',
);

function loadSopContext(): string {
  try {
    if (fs.existsSync(SOP_PATH)) {
      return fs.readFileSync(SOP_PATH, 'utf8').slice(0, 8000);
    }
  } catch {
    // ignore read error, fall back to built-in system prompt
  }
  return 'Bạn là Trợ lý AI sản xuất Xưởng may TBK (QL32-W). Chỉ trả lời trong phạm vi đơn hàng, tiến độ chuyền, năng suất VTI, lương khoán và quy chế SOP nội bộ. Không tự ý sửa dữ liệu đơn hàng/sản lượng/lương.';
}

async function buildLiveWorkshopSnapshot(): Promise<string> {
  try {
    const [orderCount, activeOrders, openAlerts] = await Promise.all([
      prisma.order.count(),
      prisma.order.findMany({
        where: { status: { in: ['NEW', 'IN_PRODUCTION'] } },
        include: { items: { include: { product: true } } },
        take: 5,
        orderBy: { dueDate: 'asc' },
      }),
      prisma.alert.count({ where: { status: 'OPEN' } }),
    ]);

    const orderSummary = activeOrders
      .map((o) => {
        const ordered = o.items.reduce((s, i) => s + i.orderedQty, 0);
        const produced = o.items.reduce((s, i) => s + i.producedQty, 0);
        return `- ${o.orderCode} (${o.customerName}, hạn ${o.dueDate.toISOString().slice(0, 10)}): ${produced}/${ordered} SP [${o.status}]`;
      })
      .join('\n');

    return `Tổng đơn hàng: ${orderCount} | Cảnh báo đang mở: ${openAlerts}\nĐơn đang chạy:\n${orderSummary || '(Chưa có đơn đang sản xuất)'}`;
  } catch {
    return 'Chưa kết nối được CSDL trực tiếp; sử dụng tài liệu SOP nội bộ Xưởng may TBK.';
  }
}

export interface ChatResponsePayload {
  reply: string;
  isFallback: boolean;
  latencyMs: number;
  toolsCalled: string[];
}

export async function processChatMessage(
  user: AuthUser,
  message: string,
): Promise<ChatResponsePayload> {
  const startedAt = Date.now();
  const sopContext = loadSopContext();
  const liveSnapshot = await buildLiveWorkshopSnapshot();
  const apiKey = process.env.COMMAND_CODE_API_KEY;
  const baseUrl = (process.env.COMMAND_CODE_BASE_URL || 'https://api.commandcode.ai/provider/v1').replace(/\/$/, '');
  const model = process.env.COMMAND_CODE_MODEL || 'deepseek/deepseek-v4-flash';

  let reply = '';
  let isFallback = false;
  const toolsCalled: string[] = ['read_workshop_snapshot', 'load_internal_sop'];

  if (!apiKey || apiKey === 'your_commandcode_user_api_key_here') {
    isFallback = true;
    reply =
      `Hiện trợ lý AI đang chạy ở chế độ dữ liệu nhanh (chưa kích hoạt khóa API).\n\n` +
      `Tóm tắt dữ liệu xưởng hiện tại:\n${liveSnapshot}`;
  } else {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 13500); // Đảm bảo NFR < 15s

    try {
      const response = await fetch(`${baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        signal: controller.signal,
        body: JSON.stringify({
          model,
          temperature: 0.2,
          messages: [
            {
              role: 'system',
              content: `${sopContext}\n\n=== NGỮ CẢNH NGƯỜI DÙNG ===\nHọ tên: ${user.fullName}\nVai trò: ${user.roles.join(', ')}\n\n=== DỮ LIỆU XƯỞNG HIỆN TẠI ===\n${liveSnapshot}`,
            },
            { role: 'user', content: message },
          ],
        }),
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errBody = await response.text().catch(() => '');
        throw new Error(`LLM HTTP ${response.status}: ${errBody.slice(0, 200)}`);
      }

      const data = (await response.json()) as any;
      reply =
        data?.choices?.[0]?.message?.content?.trim() ||
        'Trợ lý AI chưa nhận được nội dung phản hồi. Vui lòng thử hỏi lại.';
    } catch (err) {
      clearTimeout(timeoutId);
      console.warn('[Chatbot Fallback]', err instanceof Error ? err.message : err);
      isFallback = true;
      reply =
        `Trợ lý AI hiện đang bận hoặc phản hồi chậm (< 15s). Dưới đây là số liệu nhanh từ CSDL Xưởng may TBK:\n` +
        `${liveSnapshot}\n\nBạn có thể thử hỏi lại sau vài giây.`;
    }
  }

  const latencyMs = Date.now() - startedAt;

  try {
    await prisma.chatLog.create({
      data: {
        userId: user.userId,
        userRole: user.roles[0] || 'UNKNOWN',
        userMessage: message,
        assistantReply: reply,
        toolsCalled,
        latencyMs,
        isFallback,
      },
    });
  } catch (logErr) {
    console.warn('[chat_logs] Could not persist log:', logErr instanceof Error ? logErr.message : logErr);
  }

  return { reply, isFallback, latencyMs, toolsCalled };
}
