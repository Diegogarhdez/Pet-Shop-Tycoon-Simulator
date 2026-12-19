# Patitas & Co. 🐾

Juego Tycoon de tienda de mascotas en 3D, en español y pensado para móvil (táctil).
Empiezas con 250 € y una tiendita: los clientes piden mascotas y productos, repones
stock, contratas empleados, decoras, amplías y haces crecer el negocio día a día,
sin presión de tiempo en las ventas.

> **Estado: beta.** La versión pública actual es la **0.3.0**.
> La APK interna de desarrollo va por otra numeración (2.0 en el momento de la
> 0.3.0); no hay que confundirlas. La **1.0.0** será el lanzamiento final.

## Descargar la APK

Cada versión publicada lleva su APK de descarga:

- **v0.3.0 (beta)** — APK interna 2.0:
  https://drive.google.com/file/d/1oKlx8aoPP_jGHcAn-67XTM7syZfVJBhS/view?usp=drivesdk
- **v0.2.0 (beta)** — APK interna 1.9:
  https://drive.google.com/file/d/1qPbKays5QqE3WSRnKUL6EgqHFAVynlEL/view?usp=drivesdk
- **v0.1.0 (beta)** — APK interna 1.8:
  https://drive.google.com/file/d/1pv1MI2cRl7NV9g7rxryG-dGO6-2ko9r3/view?usp=drivesdk

El código de cada versión es la exportación del juego vivo en su fecha.
Instala cada APK encima de la anterior, sin desinstalar, para conservar tu partida
(desde la interna 1.8 la firma es fija y la actualización conserva los datos).

## Jugar en el navegador

El juego web es un único archivo: `index.html`. Ábrelo en el navegador o sírvelo
con cualquier servidor estático. La partida se guarda en el propio navegador.
Los anuncios reales solo funcionan en la app Android; en web van desactivados.

## Qué lleva la beta

- Mundo 3D táctil: tienda, jardín, pueblo alrededor, clima, día/noche y estaciones.
- 48+ animales y productos desbloqueables por nivel, con precios progresivos.
- Clientes que entran, eligen, hacen cola y pagan; negociación en persona.
- Empleados (cajero, cuidador, limpiador, comprador, veterinario, peluquero,
  entrenador, repartidor), caros y flojos al principio: contratar hay que ganárselo.
- Reseñas y fama: la limpieza, la espera y la calidad de atención cuentan;
  las buenas reseñas traen más clientes.
- Logros y retos fusionados, misiones diarias, pase de temporada, eventos,
  minijuegos, álbum de fotos, tutorial con Don Anselmo y guardado con respaldo
  exportable/importable.
- Anuncios opcionales (banner inferior y recompensados), nunca obligatorios.

## Compilar la APK (Capacitor)

La app Android se empaqueta con [Capacitor](https://capacitorjs.com/):

```bash
cd packaging
npm install
mkdir -p www && cp ../index.html www/index.html
npx cap sync android
cd android && ./gradlew assembleDebug
```

Notas:
- Necesitas JDK 21 y el SDK de Android.
- La firma usa un keystore propio que **no** está en este repositorio
  (`packaging/keystore/patitas.keystore`, ignorado por git). Sin él puedes
  compilar con tu propia clave, pero Android no dejará instalar esa APK encima
  de las oficiales conservando la partida.
- Las contraseñas de firma se leen de las variables de entorno
  `PATITAS_KEYSTORE_PASSWORD` y `PATITAS_KEY_PASSWORD`; nunca van en el código.
- Los iconos/splash PNG y el `gradle-wrapper.jar` son binarios y no se suben
  por la vía actual; se regeneran con Capacitor/Android Studio.

## Versionado

- Beta **0.x**: cada versión nueva sube el número (0.2.0, 0.3.0…) con su
  commit, su rama `vX.Y.Z` apuntando a ese commit, su entrada en
  [CHANGELOG.md](CHANGELOG.md) y su APK de descarga enlazada.
- **1.0.0**: lanzamiento final.
- El proceso completo está en [docs/PUBLICAR-VERSION.md](docs/PUBLICAR-VERSION.md).

## Autor

Desarrollado por **diego_ghdez**. Contacto: diegipro13@gmail.com
