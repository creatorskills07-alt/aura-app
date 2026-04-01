import type { CapacitorConfig } from '@capacitor/cli';

/**
 * Configuration Capacitor pour AURA
 * Permet la conversion future en APK Android sans refactorisation majeure
 * 
 * Pour convertir en APK :
 * 1. npx cap init
 * 2. npm install @capacitor/android
 * 3. npx cap add android
 * 4. npx cap sync
 * 5. npx cap open android (pour compiler dans Android Studio)
 */
const config: CapacitorConfig = {
  appId: 'com.aura.app',
  appName: 'AURA',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
    // En développement local, utiliser http://localhost:5173
    // url: 'http://localhost:5173',
    // cleartext: true,
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 0,
    },
    // Plugins optionnels pour les fonctionnalités mobiles
    Camera: {
      permissions: ['camera', 'photos'],
    },
    Filesystem: {
      permissions: ['read', 'write'],
    },
    Share: {
      permissions: ['share'],
    },
  },
};

export default config;
