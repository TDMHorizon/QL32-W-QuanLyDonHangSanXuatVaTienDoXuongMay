import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';

export interface AuthUser {
  userId: string;
  email: string;
  fullName: string;
  roles: string[];
  workerId?: number | null;
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthUser;
    }
  }
}

export const JWT_SECRET = process.env.JWT_SECRET || 'ql32w_dev_secret_change_in_prod';

export function signToken(payload: AuthUser): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '24h' });
}

export function requireAuth(req: Request, res: Response, next: NextFunction): void {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Thiếu token xác thực (Authorization: Bearer <token>)' });
    return;
  }
  const token = header.slice(7).trim();
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as AuthUser;
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ error: 'Token không hợp lệ hoặc đã hết hạn' });
  }
}

export function requireRoles(...allowedRoles: string[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({ error: 'Chưa xác thực người dùng' });
      return;
    }
    const hasRole = req.user.roles.some((r) => allowedRoles.includes(r));
    if (!hasRole) {
      res.status(403).json({
        error: 'Bạn không có quyền thực hiện thao tác này',
        requiredRoles: allowedRoles,
      });
      return;
    }
    next();
  };
}

export function requireKioskToken(req: Request, res: Response, next: NextFunction): void {
  const expected = process.env.TV_KIOSK_TOKEN || 'tv_kiosk_tbk_9f2a4c8e1b';
  const provided =
    (req.headers['x-kiosk-token'] as string | undefined) ||
    (req.query.token as string | undefined);
  if (!provided || provided !== expected) {
    res.status(401).json({ error: 'TV Kiosk Token không hợp lệ' });
    return;
  }
  next();
}
