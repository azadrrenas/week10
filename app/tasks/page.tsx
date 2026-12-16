import Link from 'next/link';
import { listTasks } from '@/lib/repositories/tasks';
import { listProjects } from '@/lib/repositories/projects'; 
import { NewTaskForm } from '@/components/NewTaskForm';
import { Pagination } from '@/components/Pagination';
import { redirect } from 'next/navigation';
const PAGE_SIZE = 5;

export const dynamic = 'force-dynamic';

export default async function TasksPage({
  searchParams
}: {
  searchParams: { page?: string }
}) {
  const page = Math.max(1, Number(searchParams.page) || 1);
  const { items, pages, total } = await listTasks(page, PAGE_SIZE);

if (page > pages) {
  redirect(`/tasks?page=${pages}`);
}
const projects = await listProjects();
  return (
    <>
      <NewTaskForm projects={projects} />
      <ul>
        {items.map((t) => (
          <li key={t.id} className="card">
            <Link href={`/tasks/${t.id}`}>{t.title}</Link> <small>{t.project.name}</small>
            {t.done ? ' (done)' : ''}
          </li>
        ))}
      </ul>
      <p>{items.length} tasks</p>
      <Pagination page={1} pages={1} />
    </>
  );
}
