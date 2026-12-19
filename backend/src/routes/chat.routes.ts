import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../lib/prisma';
import { requireAuth, requireRoles } from '../middleware/auth';
import { processChatMessage } from '../services/chatbot.service';

const router = Router();

const chatSchema = z.object({
  message: z.string().min(1, 'Nội dung câu hỏi không được để trống').max(2000),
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
