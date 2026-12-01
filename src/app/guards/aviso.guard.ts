// src/app/guards/aviso.guard.ts
import { Injectable, inject } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { StorageService } from '../services/storage.service';

@Injectable({ providedIn: 'root' })
export class AvisoGuard implements CanActivate {

  private storage = inject(StorageService);
  private router = inject(Router);

  async canActivate(): Promise<boolean> {
    const aceptado = await this.storage.getAvisoAceptado();
    if (!aceptado) {
      this.router.navigateByUrl('/aviso-privacidad');
      return false;
    }
    return true;
  }
}