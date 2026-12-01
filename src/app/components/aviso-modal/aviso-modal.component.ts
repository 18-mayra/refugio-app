import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonFooter,
  IonButton, IonButtons, IonItem, IonCheckbox,
  ModalController
} from '@ionic/angular';

@Component({
  selector: 'app-aviso-modal',
  templateUrl: './aviso-modal.component.html',
  styleUrls: ['./aviso-modal.component.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonHeader, IonToolbar, IonTitle, IonContent, IonFooter,
    IonButton, IonButtons, IonItem, IonCheckbox
  ]
})
export class AvisoModalComponent {

  aceptado = false;

  constructor(private modalCtrl: ModalController) {
    console.log('📋 AvisoModal CONSTRUCTOR');
  }

  cerrar() {
    this.modalCtrl.dismiss({ aceptado: false });
  }

  aceptar() {
    if (!this.aceptado) return;
    console.log('✅ Aviso ACEPTADO');
    this.modalCtrl.dismiss({ aceptado: true });
  }
}