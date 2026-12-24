import fs from 'fs';
import path from 'path';
import { prisma } from '../lib/prisma';
import { AuthUser } from '../middleware/auth';
import {
  createPendingAlertAction,
  executeReadTool,
  getAllowedToolSpecs,
  PendingAlertAction,
} from './chatbot-tools.service';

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
    // fallback below
  }
  return 'Bạn là Trợ lý AI sản xuất nội bộ của hệ thống QL32-W tại Xưởng may TBK. Chỉ trả lời trong phạm vi nghiệp vụ sản xuất, sử dụng công cụ được cấp để lấy dữ liệu thật và không tự ý ghi dữ liệu khi chưa có xác nhận.';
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
  pendingAction?: PendingAlertAction;
}

export async function processChatMessage(
  user: AuthUser,
  message: string,
): Promise<ChatResponsePayload> {
  const startedAt = Date.now();
  const sopContext = loadSopContext();
  const apiKey = process.env.COMMAND_CODE_API_KEY;
  const baseUrl = (process.env.COMMAND_CODE_BASE_URL || 'https://api.commandcode.ai/provider/v1').replace(/\/$/, '');
  const model = process.env.COMMAND_CODE_MODEL || 'deepseek/deepseek-v4-flash';

  const allowedTools = getAllowedToolSpecs(user);
  const toolsCalled: string[] = [];
  let reply = '';
  let isFallback = false;
  let pendingAction: PendingAlertAction | undefined;

  if (!apiKey || apiKey === 'your_commandcode_user_api_key_here') {
    isFallback = true;
    const liveSnapshot = await buildLiveWorkshopSnapshot();
    reply =
      `Hiện trợ lý AI đang chạy ở chế độ dữ liệu nhanh (chưa kích hoạt khóa API).\n\n` +
      `Tóm tắt dữ liệu xưởng hiện tại:\n${liveSnapshot}`;
  } else {
    const systemPrompt =
      `${sopContext}\n\n=== NGỮ CẢNH PHIÊN HIỆN TẠI ===\n` +
      `- Thời gian: ${new Date().toISOString()}\n` +
      `- Họ tên người dùng: ${user.fullName}\n` +
      `- Vai trò: ${user.roles.join(', ')}\n` +
      `- Công cụ được phép gọi trong phiên này: ${allowedTools.map((t) => t.function.name).join(', ') || 'Không có'}\n` +
      `- Quy tắc Tool Calling: Luôn ưu tiên gọi tool để lấy số liệu chính xác từ CSDL. Nếu người dùng hỏi thông tin thuộc tool không có trong danh sách được phép của vai trò hiện tại, hãy từ chối lịch sự vì vượt quyền.`;

    const messages: any[] = [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: message },
    ];

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 13500);

    try {
      for (let round = 0; round < 3; round++) {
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
            messages,
            tools: allowedTools.length > 0 ? allowedTools : undefined,
            tool_choice: allowedTools.length > 0 ? 'auto' : undefined,
          }),
        });

        if (!response.ok) {
          const errBody = await response.text().catch(() => '');
          throw new Error(`LLM HTTP ${response.status}: ${errBody.slice(0, 200)}`);
        }

        const data = (await response.json()) as any;
        const assistantMsg = data?.choices?.[0]?.message;
        const toolCalls = assistantMsg?.tool_calls;

        if (!toolCalls || toolCalls.length === 0) {
          reply =
            assistantMsg?.content?.trim() ||
            'Trợ lý AI chưa nhận được nội dung phản hồi. Vui lòng thử hỏi lại.';
          break;
        }

        messages.push(assistantMsg);

        let hitWriteConfirm = false;
        for (const tc of toolCalls) {
          const fnName = tc?.function?.name as string;
          let parsedArgs: Record<string, any> = {};
          try {
            parsedArgs = tc?.function?.arguments ? JSON.parse(tc.function.arguments) : {};
          } catch {
            parsedArgs = {};
          }

          toolsCalled.push(fnName);

          if (fnName === 'acknowledge_alert') {
            const pendingRes = await createPendingAlertAction(user, parsedArgs);
            if (pendingRes.pendingAction) {
              pendingAction = pendingRes.pendingAction;
              reply =
                `Tôi đã chuẩn bị đề xuất cập nhật cảnh báo **#${pendingAction.alertId}** (${pendingAction.alertTitle}):\n` +
                `- Trạng thái hiện tại: \`${pendingAction.currentStatus}\` → Đề xuất: \`${pendingAction.newStatus}\`\n` +
                `- Ghi chú xử lý: "${pendingAction.resolutionNote}"\n\n` +
                `Vui lòng bấm nút **Xác nhận thực hiện** bên dưới để ghi vào hệ thống (hoặc **Hủy** nếu không muốn thay đổi).`;
            } else {
              reply = pendingRes.error || 'Không thể tạo đề xuất xử lý cảnh báo.';
            }
            hitWriteConfirm = true;
            break;
          }

          const toolResult = await executeReadTool(user, fnName, parsedArgs);
          messages.push({
            role: 'tool',
            tool_call_id: tc.id,
            name: fnName,
            content: JSON.stringify(toolResult),
          });
        }

        if (hitWriteConfirm) break;
      }

      clearTimeout(timeoutId);
    } catch (err) {
      clearTimeout(timeoutId);
      console.warn('[Chatbot Fallback]', err instanceof Error ? err.message : err);
      isFallback = true;
      const liveSnapshot = await buildLiveWorkshopSnapshot();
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

  return { reply, isFallback, latencyMs, toolsCalled, pendingAction };
}
