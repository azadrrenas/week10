import { prisma } from '@/lib/prisma';

const include = { project: true } as const;
export function getTask(id: number) {
  return prisma.task.findUnique({
    where: { id },
    include
  });
}
export async function listTasks(page = 1, size = 10) {
  const [items, total] = await Promise.all([
    prisma.task.findMany({
      orderBy: { id: 'asc' },
      skip: (page - 1) * size,
      take: size,
      include
    }),
    prisma.task.count(),
  ]);

  return {
    items,
    page,
    size,
    total,
    pages: Math.max(1, Math.ceil(total / size))
  };
}
export function createTask(data: {
  projectId: number;
  title: string;
  note?: string;
}) {
  return prisma.task.create({ data });
}
export function setDone(id: number, done: boolean) {
  return prisma.task.update({
    where: { id },
    data: { done }
  });
}