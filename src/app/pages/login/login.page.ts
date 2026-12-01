import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonList, IonItem, IonInput, IonButton, IonSpinner, IonText,
  ToastController
} from '@ionic/angular';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonList, IonItem, IonInput, IonButton, IonSpinner, IonText
  ]
})
export class LoginPage {

  email = '';
  password = '';
  codigo = '';
  userId: number | null = null;
  codigoEnviado = false;
  cargando = false;

  constructor(
    private auth: AuthService,
    public router: Router,
    private toastCtrl: ToastController,
    private cdr: ChangeDetectorRef
  ) {
    console.log('🟢 LoginPage CONSTRUCTOR');
  }

  async enviarCredenciales() {
    console.log('🚀 enviarCredenciales INICIADO');

    if (!this.email || !this.password) {
      this.mostrarToast('Ingresa tu correo y contraseña', 'warning');
      return;
    }

    this.cargando = true;
    try {
      const respuesta = await this.auth.enviarCodigo(this.email, this.password);
      this.userId = respuesta.userId;
      this.codigoEnviado = true;
      this.cdr.detectChanges();
      this.mostrarToast('📧 Código enviado a tu correo', 'success');
    } catch (error: any) {
      console.error('❌ Error:', error);
      this.mostrarToast(error.message || 'Error al enviar código', 'danger');
    } finally {
      this.cargando = false;
      this.cdr.detectChanges();
    }
  }

    async verificarCodigo() {
    if (!this.codigo || this.codigo.length !== 6) {
      this.mostrarToast('Ingresa el código de 6 dígitos', 'warning');
      return;
    }

    if (!this.userId) {
      this.mostrarToast('Error de sesión, intenta de nuevo', 'danger');
      return;
    }

    this.cargando = true;
    try {
      const respuesta = await this.auth.verificarCodigo(this.userId, this.codigo);

      console.log('📦 RESPUESTA COMPLETA DEL BACKEND:', respuesta);
      this.mostrarToast('✅ Login exitoso', 'success');
      
      // 🔥 AQUÍ ESTÁ EL CAMBIO: Verificamos el rol
      const rolUsuario = respuesta.usuario?.rol?.toLowerCase();
      
      setTimeout(() => {
        if (rolUsuario === 'admin' || rolUsuario === 'superadmin') {
          // Si es admin, va al panel
          this.router.navigateByUrl('/admin', { replaceUrl: true });
        } else {
          // Si es usuario normal, va a los tabs
          this.router.navigateByUrl('/tabs/inicio', { replaceUrl: true });
        }
      }, 700);

    } catch (error: any) {
      this.mostrarToast(error.message || 'Código inválido o expirado', 'danger');
    } finally {
      this.cargando = false;
      this.cdr.detectChanges();
    }
  }
  volverALogin() {
    this.codigoEnviado = false;
    this.codigo = '';
    this.userId = null;
    this.cdr.detectChanges();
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