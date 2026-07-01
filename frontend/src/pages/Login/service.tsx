import api from '../../services/api';
import type { LoginCredentials, LoginResponse } from './types';

export async function login(credentials: LoginCredentials): Promise<LoginResponse> {
  const response = await api.post<LoginResponse>('/auth/login', credentials);
  return response.data;
}

export async function refresh(refreshToken: string): Promise<LoginResponse> {
  const response = await api.post<LoginResponse>('/auth/refresh', { refreshToken });
  return response.data;
}
