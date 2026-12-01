// src/app/services/auth.service.ts
// Login, registro y sesión - LLAMA AL BACKEND REAL

import { Injectable, inject } from '@angular/core';
import { ApiService } from './api.service';
import { StorageService } from './storage.service';
import {
  RegistroUsuario,
  UsuarioSesion,
  EnviarCodigoResponse,
  VerificarCodigoResponse,
  ApiResponse
} from '../models/usuario.model';

@Injectable({ providedIn: 'root' })
export class AuthService {

  private api = inject(ApiService);
  private storage = inject(StorageService);

  private readonly SESION_KEY = 'usuarioSesion';

  // ============================
  // REGISTRO
  // ============================
  async registrar(datos: RegistroUsuario): Promise<ApiResponse> {
    try {
      const respuesta = await this.api.post<ApiResponse>(
        '/api/usuarios/registro',
        datos
      );

      return {
        success: true,
        mensaje: respuesta.mensaje || '✅ Registro exitoso'
      };
    } catch (error: any) {
      return {
        success: false,
        mensaje: error.message || '❌ Error en el registro'
      };
    }
  }

  // ============================
  // LOGIN - PASO 1: Enviar código
  // ============================
  async enviarCodigo(email: string, password: string): Promise<EnviarCodigoResponse> {
    return await this.api.post<EnviarCodigoResponse>(
      '/api/usuarios/login/enviar-codigo',
      { email, password }
    );
  }

  // ============================
  // LOGIN - PASO 2: Verificar código
  // ============================
  async verificarCodigo(userId: number, codigo: string): Promise<VerificarCodigoResponse> {
    const respuesta = await this.api.post<VerificarCodigoResponse>(
      '/api/usuarios/login/verificar-codigo',
      { userId, codigo }
    );

    if (respuesta.success) {
      await this.storage.set('accessToken', respuesta.accessToken);
      await this.storage.set('refreshToken', respuesta.refreshToken);
      await this.storage.setObject(this.SESION_KEY, respuesta.usuario);
    }

    return respuesta;
  }

  // ============================
  // LOGOUT
  // ============================
  async logout(): Promise<void> {
    try {
      const refreshToken = await this.storage.get('refreshToken');
      const token = await this.storage.get('accessToken');

      if (token) {
        await this.api.post('/api/usuarios/logout', { refreshToken });
      }
    } catch (error) {
      console.warn('Error en logout (ignorado):', error);
    } finally {
      await this.storage.remove('accessToken');
      await this.storage.remove('refreshToken');
      await this.storage.remove(this.SESION_KEY);
    }
  }

  // ============================
  // OBTENER usuario actual
  // ============================
  async getUsuarioActual(): Promise<UsuarioSesion | null> {
    return await this.storage.getObject<UsuarioSesion>(this.SESION_KEY);
  }

  // ============================
  // VERIFICAR si está logueado
  // ============================
  async estaLogueado(): Promise<boolean> {
    const token = await this.storage.get('accessToken');
    return !!token;
  }
}