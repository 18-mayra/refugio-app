import { Injectable } from '@angular/core';
import { initializeApp } from 'firebase/app';
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth';
import { getAnalytics, logEvent } from 'firebase/analytics';

@Injectable({
  providedIn: 'root'
})
export class FirebaseService {
  
  // 🔥 TUS LLAVES DE FIREBASE
  private firebaseConfig = {
    apiKey: "AIzaSyAXTjgRp3EJiLJ0I4oXtzjTAhjva52-JEQ",
    authDomain: "refugio-animales-movil.firebaseapp.com",
    projectId: "refugio-animales-movil",
    storageBucket: "refugio-animales-movil.firebasestorage.app",
    messagingSenderId: "1014296474941",
    appId: "1:1014296474941:web:aabd7df13d14359b210154",
    measurementId: "G-ZYZS88FY42"
  };

  private app: any;
  private auth: any;
  private analytics: any;

  constructor() {
    this.app = initializeApp(this.firebaseConfig);
    this.auth = getAuth(this.app);
    this.analytics = getAnalytics(this.app);
    console.log('🔥 Firebase inicializado correctamente');
  }

    // 1. Firebase Auth (Respaldo de registro)
  async registrarEnFirebase(email: string, password: string) {
    try {
      const userCredential = await createUserWithEmailAndPassword(this.auth, email, password);
      console.log('✅ Usuario respaldado en Firebase Auth:', userCredential.user.uid);
      return userCredential.user;
    } catch (error) {
      console.warn('⚠️ Firebase Auth:', error);
      return null; // 👈 ¡AGREGA ESTA LÍNEA AQUÍ!
    }
  }

  // 2. Google Analytics (Rastreo)
  registrarEvento(nombreEvento: string, parametros: any = {}) {
    logEvent(this.analytics, nombreEvento, parametros);
    console.log(`📊 Evento Analytics registrado: ${nombreEvento}`, parametros);
  }
}