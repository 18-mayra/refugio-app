import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonButton, IonItem, IonCheckbox
} from '@ionic/angular';
import { StorageService } from '../../services/storage.service';

@Component({
  selector: 'app-aviso-privacidad',
  templateUrl: './aviso-privacidad.page.html',
  styleUrls: ['./aviso-privacidad.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonButton, IonItem, IonCheckbox
  ]
})
export class AvisoPrivacidadPage {

  aceptado = false;

  constructor(
    private router: Router,
    private storage: StorageService
  ) {}

  async aceptar() {
    if (!this.aceptado) return;
    await this.storage.setAvisoAceptado();
    this.router.navigateByUrl('/login', { replaceUrl: true });
  }
}