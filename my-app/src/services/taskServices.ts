import api from './api';

export type CreateTaskInput = {
  title: string;
  listId?: string;
  dueDate?: string;
  timeFrom?: string;
  timeUntil?: string;
};

export type BackendTask = {
  _id: string;
  title: string;
  listId: string | null;
  dueDate?: string;
  timeFrom?: string;
  timeUntil?: string;
  isCompleted: boolean;
  createdAt?: string;
};
//Create task
export async function createTask(input: CreateTaskInput): Promise<BackendTask> {
  const response = await api.post<{ success: boolean; task: BackendTask }>(
    '/tasks',
    input
  );
  return response.data.task;
}
//Get task
export async function getTasks(listId: string): Promise<BackendTask[]> {
  const response = await api.get<{ success: boolean; tasks: BackendTask[] }>(
    '/tasks',
    { params: { listId } }
  );

  return response.data.tasks;
}

export async function getAllTasks(): Promise<BackendTask[]> {
  const response = await api.get<{ success: boolean; tasks: BackendTask[] }>(
    '/tasks'
  );

  return response.data.tasks;
}

export async function updateTaskCompletion(
  taskId: string,
  isCompleted: boolean
): Promise<BackendTask> {
  const response = await api.put<{ success: boolean; task: BackendTask }>(
    `/tasks/${taskId}`,
    { isCompleted }
  );

  return response.data.task;
}

export async function deleteTask(taskId: string): Promise<void> {
  await api.delete(`/tasks/${taskId}`);
}
