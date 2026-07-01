export interface LoginCredentials {
  email: string;
  senha: string;
}

export interface LoginResponse {
  token: string;
  refreshToken: string;
  email: string;
  nome: string;
}

export interface User {
  id: string;
  email: string;
  nome: string;
  roles: string[];
}

export interface DecodedToken {
  sub?: string;
  id?: string;
  nome?: string;
  roles?: string[];
  exp?: number;
}
