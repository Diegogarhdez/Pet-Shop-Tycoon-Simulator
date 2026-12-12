import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  // Nombre visible de la app en el móvil
  appId: 'com.patitasco.app',
  appName: 'Patitas & Co.',
  // Carpeta con el juego web (la exportación del Space, v99, con AdMob real y apartado legal completo)
  webDir: 'www',
  // Versión de la app (Play exige versionCode creciente en cada subida)
  // versionCode 2 = versión 1.1 (apartado legal con datos del desarrollador)
  plugins: {
    // El plugin de AdMob se inicializa desde el propio juego (ADS_CONFIG),
    // que ya lleva los IDs reales. Aquí no hace falta nada más.
  },
  android: {
    // La app debe poder usar WebGL y aceleración por hardware (Three.js)
    allowMixedContent: false,
  },
};

export default config;
