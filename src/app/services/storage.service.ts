// src/app/services/storage.service.ts
// Reemplaza localStorage usando Capacitor Preferences

import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

@Injectable({ providedIn: 'root' })
export class StorageService {

  async set(key: string, value: string): Promise<void> {
    await Preferences.set({ key, value });
  }

  async get(key: string): Promise<string | null> {
    const { value } = await Preferences.get({ key });
    return value;
  }

  async remove(key: string): Promise<void> {
    await Preferences.remove({ key });
  }

  async clear(): Promise<void> {
    await Preferences.clear();
  }

  async setObject<T>(key: string, value: T): Promise<void> {
    await Preferences.set({ key, value: JSON.stringify(value) });
  }

  async getObject<T>(key: string): Promise<T | null> {
    const { value } = await Preferences.get({ key });
    if (!value) return null;
    try { return JSON.parse(value) as T; } catch { return null; }
  }

  // Helpers para el aviso de privacidad
  async setAvisoAceptado(): Promise<void> {
    await this.set('avisoPrivacidadAceptado', 'true');
    await this.set('avisoPrivacidadFecha', new Date().toISOString());
  }

  async getAvisoAceptado(): Promise<boolean> {
    const valor = await this.get('avisoPrivacidadAceptado');
    return valor === 'true';
  }
}