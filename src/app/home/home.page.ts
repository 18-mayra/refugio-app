import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonButton
} from '@ionic/angular';
import { AuthService } from '../services/auth.service';
import { UsuarioSesion } from '../models/usuario.model';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonButton
  ]
})
export class HomePage implements OnInit {

  usuario: UsuarioSesion | null = null;

  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  async ngOnInit() {
    this.usuario = await this.auth.getUsuarioActual();
  }

  async logout() {
    await this.auth.logout();
    this.router.navigateByUrl('/login', { replaceUrl: true });
  }
}