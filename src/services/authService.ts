import { api } from './api';
import type { TokenRequest, TokenResponse } from '../types/auth';

export async function login(username: string, password: string): Promise<string> {
  const payload: TokenRequest = { username, password };
  const { data } = await api.post<TokenResponse>('/auth/token', payload);
  return data.token;
}
