
import { PrismaClient } from '@prisma/client';

// One shared client. In development, hot reload would otherwise create a new one every time.
const g = globalThis as unknown as { prisma?: PrismaClient };

export const prisma = g.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== 'production') {
  g.prisma = prisma;
}
