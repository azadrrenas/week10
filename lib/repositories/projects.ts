
import { prisma } from '@/lib/prisma';

export function listProjects() {
  return prisma.project.findMany({
    orderBy: { name: 'asc' }
  });
}
