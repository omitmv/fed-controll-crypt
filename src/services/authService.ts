import Cookies from 'js-cookie';
import api from './api';
import { TOKEN_COOKIE_NAME, COOKIE_OPTIONS } from '../config/constants';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
  };
}

export const authService = {
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    const response = await api.post<LoginResponse>('/auth/login', credentials);
    const { token } = response.data;
    Cookies.set(TOKEN_COOKIE_NAME, token, COOKIE_OPTIONS);
    return response.data;
  },

  logout() {
    Cookies.remove(TOKEN_COOKIE_NAME);
  },

  getToken(): string | undefined {
    return Cookies.get(TOKEN_COOKIE_NAME);
  },

  isAuthenticated(): boolean {
    return !!Cookies.get(TOKEN_COOKIE_NAME);
  },
};
