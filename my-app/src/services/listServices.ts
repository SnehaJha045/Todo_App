import api from './api';

export type BackendList = {
  _id: string;
  name: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
};

export async function getLists(): Promise<BackendList[]> {
  const response = await api.get<{
    success: boolean;
    lists: BackendList[];
  }>('/lists');

  return response.data.lists;
}

export async function createList(name: string): Promise<BackendList> {
  const response = await api.post<{
    success: boolean;
    message: string;
    list: BackendList;
  }>('/lists', { name });

  return response.data.list;
}

export async function deleteList(id: string): Promise<void> {
  await api.delete(`/lists/${id}`);
}
