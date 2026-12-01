import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent, IonSpinner, 
  IonIcon, IonButton, IonCard, IonCardContent, 
  IonItem, IonLabel, IonAvatar, IonBadge, IonRefresher, IonRefresherContent,
  NavController 
} from '@ionic/angular'; // ✅ Usamos standalone para evitar errores
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-mis-solicitudes',
  templateUrl: './mis-solicitudes.page.html',
  styleUrls: ['./mis-solicitudes.page.scss'],
  standalone: true,
  imports: [
    CommonModule, IonHeader, IonToolbar, IonTitle, IonContent, IonSpinner, 
    IonIcon, IonButton, IonCard, IonCardContent, 
    IonItem, IonLabel, IonAvatar, IonBadge, IonRefresher, IonRefresherContent
  ]
})
export class MisSolicitudesPage implements OnInit {
  private api = inject(ApiService);
  private navCtrl = inject(NavController);
  private cdr = inject(ChangeDetectorRef);

  // ✅ Variable para la URL del backend (tu IP local)
  public apiUrl = 'http://192.168.1.82:3000'; 

  solicitudes: any[] = [];
  cargando: boolean = true;

  async ngOnInit() {
    await this.cargarSolicitudes();
  }

  async cargarSolicitudes(event?: any) {
    this.cargando = true;
    try {
      const res: any = await this.api.get('/api/adopciones/mis-solicitudes');
      this.solicitudes = res || [];
    } catch (error) {
      console.error('❌ Error al cargar solicitudes:', error);
    } finally {
      this.cargando = false;
      this.cdr.detectChanges();
      if (event) event.target.complete();
    }
  }

  irAlInicio() {
    this.navCtrl.navigateRoot('/tabs/inicio');
  }
}