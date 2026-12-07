import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth, type Auth } from 'firebase-admin/auth';
import { env, isFirebaseAdminConfigured } from './env.js';

let firebaseAuthInstance: Auth | null = null;

export function getFirebaseAdminAuth(): Auth | null {
  if (!isFirebaseAdminConfigured) {
    return null;
  }

  if (getApps().length === 0) {
    initializeApp({
      credential: cert({
        projectId: env.firebaseProjectId,
        clientEmail: env.firebaseClientEmail,
        privateKey: env.firebasePrivateKey,
      }),
    });
  }

  if (!firebaseAuthInstance) {
    firebaseAuthInstance = getAuth();
  }

  return firebaseAuthInstance;
}
