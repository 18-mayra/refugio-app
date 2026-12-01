import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import {
  IonContent, IonHeader, IonToolbar, IonTitle,
  IonIcon, IonButton, IonCard, IonCardContent,
  IonItem, IonLabel, AlertController, NavController // ✅ Agregado NavController
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  personCircleOutline, mailOutline,
  shieldCheckmarkOutline, logOutOutline, documentTextOutline // ✅ Agregado el icono del documento
} from 'ionicons/icons';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent, IonHeader, IonToolbar, IonTitle,
    IonIcon, IonButton, IonCard, IonCardContent,
    IonItem, IonLabel
  ]
})
export class PerfilPage implements OnInit {
  private auth = inject(AuthService);
  private router = inject(Router);
  private alertCtrl = inject(AlertController);
  private cdr = inject(ChangeDetectorRef);
  private navCtrl = inject(NavController); // ✅ Inyectado

  usuario: any = null;

  constructor() {
    // ✅ Agregado documentTextOutline aquí para que se vea el icono
    addIcons({ personCircleOutline, mailOutline, shieldCheckmarkOutline, logOutOutline, documentTextOutline });
  }

  async ngOnInit() {
    await this.cargarUsuario();
  }

  async ionViewWillEnter() {
    await this.cargarUsuario();
  }

  private async cargarUsuario() {
    this.usuario = await this.auth.getUsuarioActual();
    this.cdr.detectChanges();
  }

  // ✅ NUEVA FUNCIÓN para navegar a Mis Solicitudes
  irAMisSolicitudes() {
    this.navCtrl.navigateForward('/tabs/mis-solicitudes');
  }

  async cerrarSesion() {
    const alert = await this.alertCtrl.create({
      header: 'Cerrar sesión',
      message: '¿Estás seguro de que quieres salir de tu cuenta?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Salir',
          handler: async () => {
            await this.auth.logout();
            this.router.navigateByUrl('/login', { replaceUrl: true });
          }
        }
      ]
    });
    await alert.present();
  }
}