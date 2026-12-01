import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy, provideRouter, withComponentInputBinding, withPreloading, PreloadAllModules } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular';
import { provideHttpClient } from '@angular/common/http';

// ✅ IMPORTAR addIcons y los íconos
import { addIcons } from 'ionicons';
import {
  homeOutline,
  pawOutline,
  imagesOutline,
  personOutline,
  logOutOutline,
  chevronBackOutline,
  chevronForwardOutline
} from 'ionicons/icons';

import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';

// ✅ REGISTRAR los íconos
addIcons({
  'home-outline': homeOutline,
  'paw-outline': pawOutline,
  'images-outline': imagesOutline,
  'person-outline': personOutline,
  'log-out-outline': logOutOutline,
  'chevron-back-outline': chevronBackOutline,
  'chevron-forward-outline': chevronForwardOutline
});

bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    provideHttpClient(),
    provideRouter(routes, withPreloading(PreloadAllModules), withComponentInputBinding()),
  ],
});