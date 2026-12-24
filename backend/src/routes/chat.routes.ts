import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../lib/prisma';
import { requireAuth, requireRoles } from '../middleware/auth';
import { confirmPendingAction } from '../services/chatbot-tools.service';
import { processChatMessage } from '../services/chatbot.service';

const router = Router();

const chatSchema = z.object({
  message: z.string().min(1, 'Nội dung câu hỏi không được để trống').max(2000),
});

const confirmSchema = z.object({
  confirmationToken: z.string().min(8),
  decision: z.enum(['CONFIRM', 'CANCEL']).default('CONFIRM'),
});

router.post('/chat', requireAuth, async (req, res) => {
  const parsed = chatSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Nội dung chat không hợp lệ', details: parsed.error.flatten() });
    return;
  }

  try {
    const result = await processChatMessage(req.user!, parsed.data.message);
    res.json({ data: result });
  } catch (err) {
    console.error('[POST /chat]', err);
    res.status(500).json({ error: 'Lỗi xử lý hội thoại Chatbot AI' });
  }
});

// Human-in-the-loop confirmation endpoint for write-tool acknowledge_alert
router.post('/chat/confirm-action', requireAuth, async (req, res) => {
  const parsed = confirmSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Tham số xác nhận không hợp lệ', details: parsed.error.flatten() });
    return;
  }

  try {
    const result = await confirmPendingAction(
      req.user!,
      parsed.data.confirmationToken,
      parsed.data.decision,
    );

    await prisma.chatLog
      .create({
        data: {
          userId: req.user!.userId,
          userRole: req.user!.roles[0] || 'UNKNOWN',
          userMessage: `[${parsed.data.decision}] confirm-action (${parsed.data.confirmationToken.slice(0, 8)})`,
          assistantReply: result.message,
          toolsCalled: [`acknowledge_alert:${parsed.data.decision}`],
          latencyMs: 0,
          isFallback: false,
        },
      })
      .catch(() => {});

    if (!result.ok) {
      res.status(400).json({ error: result.message });
      return;
    }
    res.json({ data: result });
  } catch (err) {
    console.error('[POST /chat/confirm-action]', err);
    res.status(500).json({ error: 'Lỗi xác nhận thao tác cảnh báo' });
  }
});

router.get('/chat/logs', requireAuth, requireRoles('ADMIN', 'DIRECTOR'), async (_req, res) => {
  try {
    const logs = await prisma.chatLog.findMany({
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
    const serialized = logs.map((l) => ({ ...l, id: l.id.toString() }));
    res.json({ data: serialized });
  } catch (err) {
    console.error('[GET /chat/logs]', err);
    res.status(500).json({ error: 'Lỗi tải nhật ký chat_logs' });
  }
});

export default router;
