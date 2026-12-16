import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getTask } from '@/lib/repositories/tasks';
import { ToggleDone } from '@/components/ToggleDone';

export const dynamic = 'force-dynamic';

export default async function TaskPage({ params }: { params: { id: string } }) {
  const id = Number(params.id);
  const task = Number.isInteger(id) ? await getTask(id) : undefined;
  if (!task) notFound();
  return (
    <section>
      <h2>{task.title}</h2>
      <p>Project: {task.project.name}</p>
      {task.note && <p>{task.note}</p>}
      <p>{task.done ? 'Done' : 'Not done yet'}</p>
      <ToggleDone id={task.id} done={task.done} />
      <Link href="/tasks">Back to tasks</Link>
    </section>
  );
}
