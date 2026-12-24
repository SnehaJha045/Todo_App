import api from './api';

export type CreateTaskInput = {
  title: string;
  listId?: string;
  dueDate?: string;
  timeFrom?: string;
  timeUntil?: string;
};

export async function createTask(input: CreateTaskInput): Promise<void> {
  await api.post('/tasks', input);
}