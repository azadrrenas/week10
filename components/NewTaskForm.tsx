'use client';

import { useFormState } from 'react-dom';
import { createTaskAction } from '@/app/tasks/actions';
import type { ProjectOption } from '@/lib/types';

export function NewTaskForm({ projects }: { projects: ProjectOption[] }) {
  const [state, formAction] = useFormState(createTaskAction, null);
  const error = state && !state.ok ? state.error : null;
  return (
    <form action={formAction}>
      <label htmlFor="projectId">Project</label>
      <select id="projectId" name="projectId">
        {projects.map((p) => (
          <option key={p.id} value={p.id}>{p.name}</option>
        ))}
      </select>
      <label htmlFor="title">Task title</label>
      <input id="title" name="title" aria-describedby="title-error" />
      <p id="title-error" className="error">{error?.fields?.title?.[0]}</p>
      <label htmlFor="note">Note (optional)</label>
      <input id="note" name="note" />
      <p role="status" className="error">{error && !error.fields ? error.message : ''}</p>
      <button>Add task</button>
    </form>
  );
}
