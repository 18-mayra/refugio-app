import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'io.ionic.starter',
  appName: 'refugio-app',
  webDir: 'www',
  server: {
    // ✅ Permitir conexiones al backend en Render
    allowNavigation: ['refugio-animales-3y0u.onrender.com']
  },
  plugins: {
    CapacitorHttp: {
      enabled: true // ✅ Activa el plugin nativo HTTP para evitar bloqueos del WebView
    }
  }
};

export default config;