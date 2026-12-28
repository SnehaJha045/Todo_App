import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

const SESSION_KEY = 'sessionCookie';

const api = axios.create({
  baseURL: `${process.env.EXPO_PUBLIC_API_URL}/api`,
  headers: { 'Content-Type': 'application/json' },
});

console.log('API URL:', api.defaults.baseURL);

//request interceptor to add session cookie to request headers

api.interceptors.request.use(async (config) => {
  const cookie = await SecureStore.getItemAsync(SESSION_KEY);

  if (cookie) {
    config.headers.Cookie = cookie;
  }

  return config;
});

//response interceptor to store session cookie from response headers

api.interceptors.response.use(async (response) => {
  const setCookie = response.headers['set-cookie'];
  const cookieHeader = Array.isArray(setCookie) ? setCookie[0] : setCookie;

  if (cookieHeader) {
    const sessionCookie = cookieHeader.split(';')[0];

    if (sessionCookie.startsWith('connect.sid=')) {
      await SecureStore.setItemAsync(SESSION_KEY, sessionCookie);
    }
  }

  return response;
});

export async function clearSessionCookie() {
  await SecureStore.deleteItemAsync(SESSION_KEY);
}

export default api;
