import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButton,
  IonList, IonItem, IonInput, IonSelect, IonSelectOption,
  IonTextarea, IonSpinner, IonBackButton, IonButtons,
  ToastController
} from '@ionic/angular';
import { Preferences } from '@capacitor/preferences';
import { ApiService } from '../../services/api.service';
import { API_URL } from '../../config';

@Component({
  selector: 'app-editar-animal',
  templateUrl: './editar-animal.page.html',
  styleUrls: ['./editar-animal.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonHeader, IonToolbar, IonTitle, IonContent, IonButton,
    IonList, IonItem, IonInput, IonSelect, IonSelectOption,
    IonTextarea, IonSpinner, IonBackButton, IonButtons
  ]
})
export class EditarAnimalPage implements OnInit {

  animalId: string | null = null;
  esEdicion = false;
  cargando = false;
  guardando = false;

  // Variables del formulario
  tipo = 'Perro';
  nombre = '';
  edad: number | null = null;
  raza = '';
  comportamiento = '';
  vacunas = '';
  enfermedades = '';
  descripcion = '';
  estado = 'Disponible';
  imagen_url = ''; // ruta guardada en el servidor (ej. /uploads/123.png)

  // Foto elegida desde el dispositivo
  imagenSeleccionada: File | null = null;
  vistaPrevia: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private api: ApiService,
    private toastCtrl: ToastController,
    private cdr: ChangeDetectorRef
  ) {}

  async ngOnInit() {
    this.animalId = this.route.snapshot.paramMap.get('id');

    if (this.animalId && this.animalId !== 'nuevo') {
      this.esEdicion = true;
      await this.cargarAnimal();
    }
  }

  async cargarAnimal() {
    this.cargando = true;
    try {
      const animal = await this.api.get<any>(`/animales/${this.animalId}`);
      this.tipo = animal.tipo;
      this.nombre = animal.nombre;
      this.edad = animal.edad;
      this.raza = animal.raza || '';
      this.comportamiento = animal.comportamiento || '';
      this.vacunas = animal.vacunas || '';
      this.enfermedades = animal.enfermedades || '';
      this.descripcion = animal.descripcion || '';
      this.estado = animal.estado || 'Disponible';
      this.imagen_url = animal.imagen_url || '';
      this.vistaPrevia = this.urlCompleta(this.imagen_url);
    } catch (error) {
      this.mostrarToast('Error al cargar el animal', 'danger');
    } finally {
      this.cargando = false;
      this.cdr.detectChanges();
    }
  }

  private urlCompleta(url: string | null): string | null {
    if (!url || url === '/img/default.png') return null;
    if (url.startsWith('http')) return url;
    return `${API_URL}${url.startsWith('/') ? '' : '/'}${url}`;
  }

  seleccionarImagen(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      this.mostrarToast('Selecciona un archivo de imagen', 'warning');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      this.mostrarToast('La imagen no puede pesar más de 5 MB', 'warning');
      return;
    }

    this.imagenSeleccionada = file;
    const reader = new FileReader();
    reader.onload = () => {
      this.vistaPrevia = reader.result as string;
      this.cdr.detectChanges();
    };
    reader.readAsDataURL(file);
  }

  quitarImagen() {
    this.imagenSeleccionada = null;
    this.vistaPrevia = null;
    this.imagen_url = '';
  }

  // Sube la foto al servidor y devuelve la ruta (ej. "/uploads/123-456.png")
  private async subirImagen(): Promise<string | null> {
    if (!this.imagenSeleccionada) return null;

    const { value } = await Preferences.get({ key: 'accessToken' });
    const token = value ? value.replace(/^"|"$/g, '') : '';
    if (!token) throw new Error('Sesión no válida. Inicia sesión de nuevo.');

    const formData = new FormData();
    formData.append('imagen', this.imagenSeleccionada);

    const res = await fetch(`${API_URL}/api/admin/upload`, {
      method: 'POST',
      headers: { 'Authorization': 'Bearer ' + token }, // sin Content-Type
      body: formData
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || 'No se pudo subir la imagen');
    return data.url;
  }

  async guardar() {
    if (!this.nombre.trim()) {
      this.mostrarToast('El nombre es obligatorio', 'warning');
      return;
    }

    this.guardando = true;
    this.cdr.detectChanges();

    try {
      // 1. Subir la foto si se eligió una nueva
      const urlSubida = await this.subirImagen();

      const datosAnimal = {
        tipo: this.tipo,
        nombre: this.nombre.trim(),
        edad: this.edad,
        raza: this.raza,
        comportamiento: this.comportamiento,
        vacunas: this.vacunas,
        enfermedades: this.enfermedades,
        descripcion: this.descripcion,
        estado: this.estado,
        imagen_url: urlSubida || this.imagen_url || '/img/default.png'
      };

      // 2. Crear o actualizar
      if (this.esEdicion) {
        await this.api.put(`/admin/animales/${this.animalId}`, datosAnimal);
        this.mostrarToast('✅ Animal actualizado', 'success');
      } else {
        await this.api.post(`/admin/animales`, datosAnimal);
        this.mostrarToast('✅ Animal creado', 'success');
      }

      setTimeout(() => this.router.navigateByUrl('/admin'), 800);

    } catch (error: any) {
      this.mostrarToast(error.message || 'Error al guardar', 'danger');
    } finally {
      this.guardando = false;
      this.cdr.detectChanges();
    }
  }

  async mostrarToast(mensaje: string, color: string) {
    const toast = await this.toastCtrl.create({
      message: mensaje, duration: 2500, color, position: 'bottom'
    });
    await toast.present();
  }
}