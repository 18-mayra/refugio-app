import { Injectable, inject } from '@angular/core';
import { ApiService } from './api.service';

@Injectable({ providedIn: 'root' })
export class AnimalesService {

  private api = inject(ApiService);

  async obtenerAnimales(): Promise<any[]> {
    try {
      const animales = await this.api.get<any[]>('/animales');
      return animales;
    } catch (error) {
      console.error('Error al obtener animales:', error);
      return [];
    }
  }
}