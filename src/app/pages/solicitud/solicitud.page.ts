import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import {
  IonContent, IonHeader, IonToolbar, IonTitle, IonButtons,
  IonBackButton, IonButton, IonItem, IonInput, IonTextarea,
  IonCard, IonCardContent, IonSpinner, AlertController
} from '@ionic/angular';
import { AnimalesService } from '../../services/animales.service';
import { AuthService } from '../../services/auth.service';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-solicitud',
  templateUrl: './solicitud.page.html',
  styleUrls: ['./solicitud.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonContent, IonHeader, IonToolbar, IonTitle, IonButtons,
    IonBackButton, IonButton, IonItem, IonInput, IonTextarea,
    IonCard, IonCardContent, IonSpinner
  ]
})
export class SolicitudPage implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private animalesService = inject(AnimalesService);
  private auth = inject(AuthService);
  private api = inject(ApiService);
  private alertCtrl = inject(AlertController);
  private cdr = inject(ChangeDetectorRef);

  animal: any = null;
  cargando = true;
  enviando = false;

  form = { nombre: '', email: '', telefono: '', direccion: '', mensaje: '' };

  async ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    // Rellenar nombre y correo con los datos de la sesión
    const usuario = await this.auth.getUsuarioActual();
    if (usuario) {
      this.form.nombre = usuario.nombre || '';
      this.form.email = usuario.email || '';
    }

    try {
      const lista = await this.animalesService.obtenerAnimales();
      this.animal = lista.find((a: any) => Number(a.id) === id) || null;
    } catch (e) {
      console.error('Error cargando animal:', e);
    } finally {
      this.cargando = false;
      this.cdr.detectChanges();
    }
  }

  private async mostrar(header: string, message: string) {
    const alert = await this.alertCtrl.create({ header, message, buttons: ['OK'] });
    await alert.present();
  }

  async enviar() {
    const { nombre, email, telefono, direccion, mensaje } = this.form;

    if (!nombre.trim() || !email.trim() || !telefono.trim() || !mensaje.trim()) {
      await this.mostrar('Faltan datos', 'Por favor completa todos los campos obligatorios.');
      return;
    }
    if (!this.animal) return;

    this.enviando = true;
    this.cdr.detectChanges();

    try {
      // ApiService agrega el token de sesión y usa HTTP nativo
      await this.api.post('/api/adopciones', {
        animal_id: this.animal.id,
        nombre: nombre.trim(),
        email: email.trim(),
        telefono: telefono.trim(),
        direccion: direccion.trim(),
        mensaje: mensaje.trim()
      });

      const alert = await this.alertCtrl.create({
        header: '✅ ¡Solicitud enviada!',
        message: 'El refugio se pondrá en contacto contigo pronto.',
        buttons: ['OK']
      });
      await alert.present();
      await alert.onDidDismiss();
      this.router.navigateByUrl('/tabs/animales', { replaceUrl: true });

    } catch (e: any) {
      console.error('Error:', e);
      await this.mostrar('❌ Error', e.message || 'No se pudo enviar la solicitud');
      // 401 = la sesión venció: hay que entrar de nuevo
      if (e.status === 401) {
        this.router.navigateByUrl('/login', { replaceUrl: true });
      }
    } finally {
      this.enviando = false;
      this.cdr.detectChanges();
    }
  }
}