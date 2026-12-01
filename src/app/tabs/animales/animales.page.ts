import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent,
  IonSpinner, IonText, IonBadge, IonSearchbar, IonSegment,
  IonSegmentButton, IonLabel, IonButton
} from '@ionic/angular';
import { AnimalesService } from '../../services/animales.service';
import { FirebaseService } from '../../services/firebase.service';
import { API_URL } from '../../config';

@Component({
  selector: 'app-animales',
  templateUrl: './animales.page.html',
  styleUrls: ['./animales.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent,
    IonSpinner, IonText, IonBadge, IonSearchbar, IonSegment,
    IonSegmentButton, IonLabel, IonButton
  ]
})
export class AnimalesPage implements OnInit {

  animales: any[] = [];
  animalesFiltrados: any[] = [];
  cargando = true;

  textoBusqueda = '';
  tipoSeleccionado = 'Todos';

  constructor(
    private animalesService: AnimalesService,
    private cdr: ChangeDetectorRef,
    private firebase: FirebaseService,
    private router: Router
  ) {}

  async ngOnInit() {
    await this.cargarAnimales();

    // 📊 REGISTRAMOS EL EVENTO EN GOOGLE ANALYTICS
    this.firebase.registrarEvento('catalogo_abierto', {
      total_animales: this.animales.length,
      fecha: new Date().toISOString()
    });
  }

  async cargarAnimales() {
    this.cargando = true;
    this.animales = await this.animalesService.obtenerAnimales();
    this.filtrar();
    this.cargando = false;
    this.cdr.detectChanges();
  }

  filtrar() {
    let filtrados = [...this.animales];

    if (this.tipoSeleccionado !== 'Todos') {
      filtrados = filtrados.filter(a => a.tipo === this.tipoSeleccionado);
    }

    if (this.textoBusqueda.trim() !== '') {
      const texto = this.textoBusqueda.trim().toLowerCase();
      filtrados = filtrados.filter(a =>
        (a.nombre && a.nombre.toLowerCase().includes(texto)) ||
        (a.raza && a.raza.toLowerCase().includes(texto))
      );
    }

    this.animalesFiltrados = filtrados;
    this.cdr.detectChanges();
  }

  buscar(event: any) {
    this.textoBusqueda = event.detail.value;
    this.filtrar();
  }

  cambiarTipo(tipo: string) {
    this.tipoSeleccionado = tipo;
    this.filtrar();
  }

  getImagenUrl(animal: any): string {
    if (!animal.imagen_url || animal.imagen_url === '/img/default.png') {
      return animal.tipo === 'Perro' ? 'assets/img/perro.png' : 'assets/img/gato.png';
    }
    if (animal.imagen_url.startsWith('http')) return animal.imagen_url;
    return `${API_URL}${animal.imagen_url.startsWith('/') ? '' : '/'}${animal.imagen_url}`;
  }

  verDetalles(animal: any) {
    this.router.navigate(['/detalle-animal', animal.id]);
  }

  solicitar(animal: any) {
    this.router.navigate(['/solicitud', animal.id]);
  }
}