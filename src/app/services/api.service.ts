// src/app/services/api.service.ts
// Cliente HTTP centralizado usando CapacitorHttp (nativo)

import { Injectable, inject } from '@angular/core';
import { CapacitorHttp, HttpResponse } from '@capacitor/core';
import { StorageService } from './storage.service';
import { API_URL } from '../config';

type Metodo = 'GET' | 'POST' | 'PUT' | 'DELETE';

// Render (plan gratis) puede tardar cerca de un minuto en despertar
const TIMEOUT_MS = 60000;

@Injectable({ providedIn: 'root' })
export class ApiService {

  private readonly BASE_URL = API_URL;
  private storage = inject(StorageService);

  private async getHeaders() {
    const headers: any = { 'Content-Type': 'application/json' };
    const token = await this.storage.get('accessToken');
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
  }

  private async request<T>(metodo: Metodo, endpoint: string, body?: any): Promise<T> {
    const headers = await this.getHeaders();

    let response: HttpResponse;
    try {
      response = await CapacitorHttp.request({
        method: metodo,
        url: `${this.BASE_URL}${endpoint}`,
        headers,
        data: body,
        connectTimeout: TIMEOUT_MS,
        readTimeout: TIMEOUT_MS
      });
    } catch (error: any) {
      // Sin internet, servidor caído, tiempo agotado, etc.
      console.error('❌ Error de red:', error?.message || error);
      throw new Error(
        'No se pudo conectar con el servidor. Revisa tu internet e inténtalo de nuevo; ' +
        'si el servidor estaba inactivo puede tardar hasta un minuto en responder.'
      );
    }

    // CapacitorHttp NO lanza error en respuestas 4xx/5xx: hay que revisarlas
    if (response.status >= 400) {
      const data: any = response.data;
      const esObjeto = data && typeof data === 'object';
      const mensaje =
        (esObjeto && (data.mensaje || data.error || data.message)) ||
        `Error del servidor (${response.status})`;

      console.error(`❌ API Error ${response.status}:`, mensaje);

      const err: any = new Error(mensaje);
      err.status = response.status;
      err.code = esObjeto ? data.code : undefined;
      throw err;
    }

    return response.data as T;
  }

  get<T>(endpoint: string): Promise<T> {
    return this.request<T>('GET', endpoint);
  }

  post<T>(endpoint: string, body: any): Promise<T> {
    return this.request<T>('POST', endpoint, body);
  }

  put<T>(endpoint: string, body: any): Promise<T> {
    return this.request<T>('PUT', endpoint, body);
  }

  delete<T>(endpoint: string): Promise<T> {
    return this.request<T>('DELETE', endpoint);
  }
}