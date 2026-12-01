import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonList, IonItem, IonInput, IonButton, IonSpinner,
  IonCheckbox,
  ToastController, ModalController
} from '@ionic/angular';
import { AuthService } from '../../services/auth.service';
import { AvisoModalComponent } from '../../components/aviso-modal/aviso-modal.component';
import { FirebaseService } from '../../services/firebase.service'; // 👈 NUEVO

@Component({
  selector: 'app-registro',
  templateUrl: './registro.page.html',
  styleUrls: ['./registro.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonList, IonItem, IonInput, IonButton, IonSpinner,
    IonCheckbox
  ]
})
export class RegistroPage {

  nombre = '';
  email = '';
  password = '';
  confirmPassword = '';
  cargando = false;
  avisoAceptado = false;

  constructor(
    private auth: AuthService,
    public router: Router,
    private toastCtrl: ToastController,
    private modalCtrl: ModalController,
    private cdr: ChangeDetectorRef,
    private firebase: FirebaseService // 👈 NUEVO
  ) {
    console.log('📝 RegistroPage CONSTRUCTOR');
  }

  async abrirAviso() {
    console.log('📋 Abriendo modal de aviso en Registro');
    const modal = await this.modalCtrl.create({
      component: AvisoModalComponent,
      backdropDismiss: false
    });

    await modal.present();

    const { data } = await modal.onWillDismiss();
    console.log('📋 Modal cerrado con:', data);

    if (data?.aceptado) {
      this.avisoAceptado = true;
      this.mostrarToast('✅ Aviso aceptado', 'success');
      this.cdr.detectChanges();
    }
  }

  async registrar() {
    if (!this.avisoAceptado) {
      this.mostrarToast('Debes aceptar el Aviso de Privacidad', 'warning');
      return;
    }

    if (!this.nombre || !this.email || !this.password) {
      this.mostrarToast('Todos los campos son obligatorios', 'warning');
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.mostrarToast('Las contraseñas no coinciden', 'warning');
      return;
    }

    if (this.password.length < 8) {
      this.mostrarToast('La contraseña debe tener al menos 8 caracteres', 'warning');
      return;
    }

    this.cargando = true;

    const respuesta = await this.auth.registrar({
      nombre: this.nombre,
      email: this.email,
      password: this.password
    });

    this.cargando = false;
    this.cdr.detectChanges();

    if (respuesta.success) {
      
      // 🔥 RESPALDO EN FIREBASE AUTH
      await this.firebase.registrarEnFirebase(this.email, this.password);

      this.mostrarToast('✅ Registro exitoso', 'success');
      setTimeout(() => {
        this.router.navigateByUrl('/login');
      }, 800);
    } else {
      this.mostrarToast(respuesta.mensaje || 'Error en el registro', 'danger');
    }
  }

  async mostrarToast(mensaje: string, color: string) {
    const toast = await this.toastCtrl.create({
      message: mensaje,
      duration: 2500,
      color,
      position: 'bottom'
    });
    await toast.present();
  }
}