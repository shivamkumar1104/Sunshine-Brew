import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 5000,
});

api.interceptors.request.use((config) => {
  try {
    const raw = localStorage.getItem('sunshine_brew_user_session_v1');
    const session = raw ? JSON.parse(raw) : null;
    if (session?.accessToken) {
      config.headers.Authorization = `Bearer ${session.accessToken}`;
    }
  } catch {
    // ignore storage errors
  }
  return config;
});

api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message =
      error?.response?.data?.error ||
      error?.message ||
      'Network error. Please try again.';
    return Promise.reject(new Error(message));
  }
);

export default api;
