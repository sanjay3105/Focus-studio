import type { NextFunction, Request, Response } from 'express';
import { env } from '../config/env.js';
import { getFirebaseAdminAuth } from '../config/firebaseAdmin.js';
import { AppError } from '../utils/AppError.js';

export interface AuthenticatedAdmin {
  uid: string;
  email?: string;
}

declare global {
  namespace Express {
    interface Request {
      admin?: AuthenticatedAdmin;
    }
  }
}

export async function requireAdmin(req: Request, _res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next(
      new AppError(401, 'UNAUTHORIZED', 'Authorization Bearer token is required.')
    );
  }

  const token = authHeader.slice('Bearer '.length).trim();
  if (!token) {
    return next(new AppError(401, 'UNAUTHORIZED', 'Empty authentication token.'));
  }

  const adminAuth = getFirebaseAdminAuth();
  if (!adminAuth) {
    return next(
      new AppError(
        503,
        'AUTH_NOT_CONFIGURED',
        'Firebase Admin SDK is not configured on the server.'
      )
    );
  }

  try {
    const decoded = await adminAuth.verifyIdToken(token);
    if (
      env.adminEmails.length > 0 &&
      (!decoded.email || !env.adminEmails.includes(decoded.email.toLowerCase()))
    ) {
      return next(
        new AppError(403, 'FORBIDDEN', 'This account does not have admin access.')
      );
    }

    req.admin = {
      uid: decoded.uid,
      email: decoded.email,
    };
    return next();
  } catch (error) {
    return next(
      new AppError(401, 'INVALID_TOKEN', 'Invalid or expired authentication token.')
    );
  }
}
