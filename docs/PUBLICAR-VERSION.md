# Cómo publicar una versión nueva

Repositorio: https://github.com/Diegogarhdez/Pet-Shop-Tycoon-Simulator

Cada versión pública (0.2.0, 0.3.0… y la 1.0.0 final) sale con su código,
su entrada en el CHANGELOG y su APK de descarga.

## Pasos

1. **Exportar el juego vivo** (Space `tienda-de-mascotas-tycoon`) y copiar la
   exportación como `index.html` en la raíz del repo local
   (`workspace/goals/patitas-co-pet-shop-tycoon/github/patitas-co/`).
2. **Sincronizar el empaquetado**: copiar la configuración Capacitor/Android
   (solo archivos de texto) desde `packaging/`, saneando siempre
   `android/app/build.gradle` para que las contraseñas de firma queden como
   variables de entorno (`PATITAS_KEYSTORE_PASSWORD`, `PATITAS_KEY_PASSWORD`).
3. **Revisar seguridad archivo a archivo**: nunca keystore, contraseñas,
   tokens, `local.properties`, herramientas (`tools/`), `node_modules`,
   salidas de compilación ni binarios. El `.gitignore` lo cubre, pero se
   comprueba igualmente con una búsqueda de `password|secret|token|keystore`.
4. **APK de la versión**: compilar la APK interna que corresponda, subirla a
   Drive con enlace público y actualizar el archivo fijo `patitas-version.json`
   de Drive (aviso de actualización dentro de la app).
5. **CHANGELOG**: añadir la entrada de la versión con fecha, novedades y el
   enlace de descarga de su APK. Actualizar también el enlace del README.
6. **Subir a GitHub** con el conector (snapshot `push_files`) a la rama `main`,
   mensaje de commit `vX.Y.Z: resumen`, y crear la rama `vX.Y.Z` apuntando a
   ese commit como marcador de la versión.
7. **Registrar** la sincronización en el archivo
   `patitas-co.muse-github-snapshot-sync.json` junto al repo local (fuera del
   repo), con el SHA confirmado y las rutas subidas.

## Limitación actual y alternativa

El conector de GitHub disponible no permite crear etiquetas ni releases ni
subir binarios (assets) a una release. Por eso cada versión se marca con una
rama `vX.Y.Z` y la APK se enlaza desde Drive en el CHANGELOG y el README.

Cuando se quiera la release «de verdad» en GitHub, Diego puede crearla en
1 minuto desde la web de GitHub (Releases → Draft a new release → etiqueta
`vX.Y.Z` sobre la rama de la versión) y adjuntar el archivo APK de Drive.
El código y las notas ya estarán listos en el repo.
