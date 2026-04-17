import axios from 'axios';
import Cookies from 'js-cookie';
import { API_BASE_URL, API_TIMEOUT } from '../config/api';
import { TOKEN_COOKIE_NAME } from '../config/constants';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = Cookies.get(TOKEN_COOKIE_NAME);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      Cookies.remove(TOKEN_COOKIE_NAME);
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
