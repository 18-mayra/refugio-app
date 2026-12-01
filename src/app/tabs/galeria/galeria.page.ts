import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import {
  IonContent, IonHeader, IonToolbar, IonTitle,
  IonSpinner, IonRefresher, IonRefresherContent
} from '@ionic/angular';
import { AnimalesService } from '../../services/animales.service';
import { API_URL } from '../../config';

@Component({
  selector: 'app-galeria',
  templateUrl: './galeria.page.html',
  styleUrls: ['./galeria.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent, IonHeader, IonToolbar, IonTitle,
    IonSpinner, IonRefresher, IonRefresherContent
  ]
})
export class GaleriaPage implements OnInit {
  private sanitizer = inject(DomSanitizer);
  private animalesService = inject(AnimalesService);
  private cdr = inject(ChangeDetectorRef);

  animales: any[] = [];
  cargando = true;
  error = false;

  videos: { url: SafeResourceUrl; titulo: string }[] = [];

  constructor() {
    const lista = [
      { id: 'umI5AtvCtm0', titulo: '🐕 Canelo, el perro fiel - Una historia de lealtad' },
      { id: 'ZMgiiU-mMww', titulo: '🐕🐈 Amistad entre perros y gatos' },
      { id: 'u0XHVssfsYM', titulo: '😻 Gatitos bebés - Momentos tiernos y divertidos' }
    ];
    this.videos = lista.map(v => ({
      url: this.sanitizer.bypassSecurityTrustResourceUrl(
        `https://www.youtube.com/embed/${v.id}`
      ),
      titulo: v.titulo
    }));
  }

  async ngOnInit() {
    await this.cargarAnimales();
  }

  async cargarAnimales() {
    this.cargando = true;
    this.error = false;
    this.cdr.detectChanges();
    try {
      this.animales = await this.animalesService.obtenerAnimales();
    } catch (e) {
      console.error('Error cargando galería:', e);
      this.error = true;
    } finally {
      this.cargando = false;
      this.cdr.detectChanges();
    }
  }

  async recargar(event: any) {
    await this.cargarAnimales();
    event.target.complete();
  }

  imagenDe(animal: any): string {
    if (!animal.imagen_url || animal.imagen_url === '/img/default.png') {
      return animal.tipo === 'Perro' ? 'assets/img/perro.png' : 'assets/img/gato.png';
    }
    if (animal.imagen_url.startsWith('http')) return animal.imagen_url;
    return `${API_URL}${animal.imagen_url.startsWith('/') ? '' : '/'}${animal.imagen_url}`;
  }

  imagenError(event: Event) {
    (event.target as HTMLImageElement).src = 'assets/img/perro.png';
  }
}