import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';
import { env, isDatabaseConfigured } from './env.js';

let prismaInstance: PrismaClient | null = null;
let pgPool: pg.Pool | null = null;

export function getPrisma(): PrismaClient {
  if (!isDatabaseConfigured) {
    throw new Error('DATABASE_URL is missing or contains a placeholder password.');
  }

  if (!prismaInstance) {
    const connectionString = env.databaseUrl;
    const isLocal =
      connectionString.includes('localhost') || connectionString.includes('127.0.0.1');

    pgPool = new pg.Pool({
      connectionString,
      ssl: isLocal ? false : { rejectUnauthorized: false },
      max: 10,
    });

    const adapter = new PrismaPg(pgPool);
    prismaInstance = new PrismaClient({ adapter });
  }

  return prismaInstance;
}

export async function checkDatabaseHealth(): Promise<{ connected: boolean; message: string }> {
  if (!isDatabaseConfigured) {
    return {
      connected: false,
      message: 'DATABASE_URL is not configured or still has a placeholder password.',
    };
  }

  try {
    const client = getPrisma();
    await client.$queryRawUnsafe('SELECT 1');
    return { connected: true, message: 'PostgreSQL connected' };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Database connection failed';
    return { connected: false, message };
  }
}

export async function disconnectPrisma(): Promise<void> {
  if (prismaInstance) {
    await prismaInstance.$disconnect();
    prismaInstance = null;
  }
  if (pgPool) {
    await pgPool.end();
    pgPool = null;
  }
}
