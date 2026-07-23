import axios from 'axios';
import { API_URL } from '../config';

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor — attaches a token if present, and logs every outgoing call
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    console.log(`[axios] → ${config.method?.toUpperCase()} ${config.url}`, config.data ?? '');
    return config;
  },
  (error) => {
    console.error('[axios] request error', error);
    return Promise.reject(error);
  },
);

// Response interceptor — logs every response and normalizes errors
api.interceptors.response.use(
  (response) => {
    console.log(`[axios] ← ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    if (error.response) {
      console.error(`[axios] server error ${error.response.status}`, error.response.data);
      if (error.response.status === 401) {
        // token kadaluarsa — arahkan ke halaman login jika ada
        // window.location.href = '/login';
      }
    } else if (error.request) {
      console.error('[axios] no response from server (backend mati / CORS?)', error.request);
    } else {
      console.error('[axios] request setup error', error.message);
    }
    return Promise.reject(error);
  },
);

export default api;
