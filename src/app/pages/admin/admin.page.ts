import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router'; // 👈 Agrega RouterLink aquí
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButton,
  IonList, IonItem, IonLabel, IonBadge, IonSegment,
  IonSegmentButton, IonCard, IonCardHeader, IonCardTitle, IonCardContent,
  IonButtons, IonSpinner, ToastController, AlertController
} from '@ionic/angular';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.page.html',
  styleUrls: ['./admin.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule, RouterLink,
    IonHeader, IonToolbar, IonTitle, IonContent, IonButton,
    IonList, IonItem, IonLabel, IonBadge, IonSegment,
    IonSegmentButton, IonCard, IonCardHeader, IonCardTitle, IonCardContent,
    IonButtons, IonSpinner
  ]
})
export class AdminPage implements OnInit {

  seccionActual = 'animales'; // 'animales', 'usuarios', 'adopciones'
  
  animales: any[] = [];
  usuarios: any[] = [];
  adopciones: any[] = [];
  cargando = false;

  constructor(
    private api: ApiService,
    private auth: AuthService,
    private router: Router,
    private toastCtrl: ToastController,
    private alertCtrl: AlertController,
    private cdr: ChangeDetectorRef
  ) {}

  async ngOnInit() {
  console.log('🛡️ Entrando a AdminPage...');
    
  // Verificar que sea admin
  const usuario = await this.auth.getUsuarioActual();
  console.log('👤 Usuario actual en Admin:', usuario);

  // Convertimos el rol a minúsculas para evitar problemas de mayúsculas
  const rolUsuario = usuario?.rol?.toLowerCase();

    if (!usuario || (rolUsuario !== 'admin' && rolUsuario !== 'superadmin')) {
      console.warn('⛔ Acceso denegado. No eres admin.');
      this.router.navigateByUrl('/tabs/inicio', { replaceUrl: true });
      return;
    }
    
    console.log('✅ Acceso concedido al panel de Admin');
    await this.cargarTodo();
  }

  async cargarTodo() {
    this.cargando = true;
    try {
      this.animales = await this.api.get<any[]>('/animales');
      this.usuarios = await this.api.get<any[]>('/api/usuarios/todos');
      this.adopciones = await this.api.get<any[]>('/api/adopciones');
    } catch (error) {
      console.error('Error cargando admin data:', error);
    } finally {
      this.cargando = false;
      this.cdr.detectChanges();
    }
  }

  cambiarSeccion(seccion: string) {
    this.seccionActual = seccion;
  }

  async cerrarSesion() {
    await this.auth.logout();
    this.router.navigateByUrl('/login', { replaceUrl: true });
  }

  async eliminarAnimal(id: number) {
    const alert = await this.alertCtrl.create({
      header: '¿Eliminar animal?',
      message: 'Esta acción no se puede deshacer.',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { text: 'Eliminar', role: 'destructive', handler: async () => {
            try {
              await this.api.delete(`/admin/animales/${id}`);
              this.mostrarToast('Animal eliminado', 'success');
              await this.cargarTodo();
            } catch (error) {
              this.mostrarToast('Error al eliminar', 'danger');
            }
          }
        }
      ]
    });
    await alert.present();
  }

  async bloquearUsuario(id: number) {
    try {
      await this.api.put(`/api/usuarios/bloquear/${id}`, {});
      this.mostrarToast('Usuario bloqueado', 'success');
      await this.cargarTodo();
    } catch (error) {
      this.mostrarToast('Error al bloquear', 'danger');
    }
  }

  async responderAdopcion(id: number, accion: 'aprobar' | 'rechazar') {
    try {
      await this.api.put(`/api/adopciones/${accion}/${id}`, {});
      this.mostrarToast(`Adopción ${accion === 'aprobar' ? 'aprobada' : 'rechazada'}`, 'success');
      await this.cargarTodo();
    } catch (error) {
      this.mostrarToast('Error al procesar', 'danger');
    }
  }

  async mostrarToast(mensaje: string, color: string) {
    const toast = await this.toastCtrl.create({
      message: mensaje, duration: 2000, color, position: 'bottom'
    });
    await toast.present();
  }
}