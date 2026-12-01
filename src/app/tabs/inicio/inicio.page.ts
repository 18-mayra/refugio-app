import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonCard, IonCardHeader, IonCardTitle, IonCardContent
} from '@ionic/angular';
import { AuthService } from '../../services/auth.service';
import { UsuarioSesion } from '../../models/usuario.model';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonCard, IonCardHeader, IonCardTitle, IonCardContent
  ]
})
export class InicioPage implements OnInit {

  usuario: UsuarioSesion | null = null;

  // Carrusel
  slides = [
    { src: 'assets/img/perro.png',  alt: 'Perro' },
    { src: 'assets/img/gato.png',   alt: 'Gato' },
    { src: 'assets/img/perro2.png', alt: 'Perro 2' },
    { src: 'assets/img/gato2.png',  alt: 'Gato 2' }
  ];
  slideActual = 0;

  // Cards de cuidado
  cardsPerro = [
    { icono: '🍖', titulo: 'Alimentación', texto: 'Dale comida balanceada y agua limpia todos los días.' },
    { icono: '🏃', titulo: 'Ejercicio',    texto: 'Los perros necesitan salir a caminar y jugar diariamente.' },
    { icono: '🩺', titulo: 'Salud',        texto: 'Llévalo al veterinario y mantén sus vacunas al día.' },
    { icono: '❤️', titulo: 'Cariño',       texto: 'Dedícale tiempo, amor y atención para que sea feliz.' }
  ];

  cardsGato = [
    { icono: '🥛', titulo: 'Alimentación', texto: 'Proporciónale alimento adecuado y agua fresca.' },
    { icono: '🧼', titulo: 'Higiene',      texto: 'Mantén limpia su caja de arena y su espacio.' },
    { icono: '🧸', titulo: 'Juego',        texto: 'Los gatos necesitan juguetes para mantenerse activos.' },
    { icono: '🏠', titulo: 'Espacio',      texto: 'Bríndale un lugar seguro y cómodo para descansar.' }
  ];

  constructor(
    private auth: AuthService,
    private cdr: ChangeDetectorRef
  ) {
    console.log('🏠 InicioPage CONSTRUCTOR');
  }

  async ngOnInit() {
    console.log('🏠 InicioPage ngOnInit');
    this.usuario = await this.auth.getUsuarioActual();
    console.log('👤 Usuario en Inicio:', this.usuario);

    // Auto-slide cada 5 segundos
    setInterval(() => this.nextSlide(), 5000);

    // Forzar detección de cambios
    this.cdr.detectChanges();
  }

  nextSlide() {
    this.slideActual = (this.slideActual + 1) % this.slides.length;
    this.cdr.detectChanges();
  }

  prevSlide() {
    this.slideActual = (this.slideActual - 1 + this.slides.length) % this.slides.length;
    this.cdr.detectChanges();
  }

  irASlide(index: number) {
    this.slideActual = index;
    this.cdr.detectChanges();
  }
}