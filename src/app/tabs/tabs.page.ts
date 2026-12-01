import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel
} from '@ionic/angular';

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.page.html',
  styleUrls: ['./tabs.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel
  ]
})
export class TabsPage {
  constructor() {
    console.log('🎯 TabsPage cargado');
  }
}