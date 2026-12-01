import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import {
  IonContent, IonHeader, IonToolbar, IonTitle, IonButtons,
  IonBackButton, IonButton, IonSpinner
} from '@ionic/angular';
import { AnimalesService } from '../../services/animales.service';
import { API_URL } from '../../config';

@Component({
  selector: 'app-detalle-animal',
  templateUrl: './detalle-animal.page.html',
  styleUrls: ['./detalle-animal.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent, IonHeader, IonToolbar, IonTitle, IonButtons,
    IonBackButton, IonButton, IonSpinner
  ]
})
export class DetalleAnimalPage implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private animalesService = inject(AnimalesService);
  private cdr = inject(ChangeDetectorRef);

  animal: any = null;
  cargando = true;
  error = false;

  async ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    try {
      const lista = await this.animalesService.obtenerAnimales();
      this.animal = lista.find((a: any) => Number(a.id) === id) || null;
      this.error = !this.animal;
    } catch (e) {
      console.error('Error cargando detalle:', e);
      this.error = true;
    } finally {
      this.cargando = false;
      this.cdr.detectChanges();
    }
  }

  get disponible(): boolean {
    return (this.animal?.estado || '').toLowerCase() === 'disponible';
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

  solicitar() {
    this.router.navigate(['/solicitud', this.animal.id]);
  }
}