import api, { clearSessionCookie } from './api';

export interface User {
  _id: string;
  name: string;
  email: string;
}

export async function loginUser(email: string, password: string) {
  const response = await api.post('/users/login', { email, password });
  return response.data as { user: User };
}

export async function getCurrentUser() {
  const response = await api.get('/users/me');
  return response.data.user as User;
}

export async function logoutUser() {
  try {
    await api.post('/users/logout');
  } finally {
    await clearSessionCookie();
  }
}

export async function registerUser(
  name: string,
  email: string,
  password: string
) {
  const response = await api.post('/users/register', {
    name,
    email,
    password,
  });

  return response.data as { user: User };
}