// src/app/models/usuario.model.ts

export type RolUsuario = 'admin' | 'usuario' | 'superadmin';

export interface UsuarioSesion {
  id: number;
  email: string;
  nombre: string;
  rol: RolUsuario;
}

export interface RegistroUsuario {
  nombre: string;
  email: string;
  password: string;
}

export interface EnviarCodigoResponse {
  mensaje: string;
  userId: number;
  expira: string;
}

export interface VerificarCodigoResponse {
  success: boolean;
  accessToken: string;
  refreshToken: string;
  usuario: UsuarioSesion;
}

export interface ApiResponse {
  success?: boolean;
  mensaje?: string;
  error?: string;
}