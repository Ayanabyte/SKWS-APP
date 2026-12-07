# SKWS · DS Builder

Web independiente de Desert Storm, portada desde Ayanabyte/HOLa-web, commit `3200510c261ecf5743abd9df38861d3d2fd54d9c`.

Conserva convocatoria por viernes y equipos A/B, 20 titulares y 10 suplentes, lectura de capturas con Tesseract, revisión de nombres y THP, mapas por fases, misiones, asignación de suplentes, borradores, publicación, correo, anuncios y carteles PNG. Incluye acceso de administradores y alta/actualización de miembros. Se retiraron las listas de jugadores, auditoría de capturas antiguas y conexión al proyecto anterior.

## Estado

Código preparado. Falta crear y conectar el proyecto de Supabase de la nueva cuenta. No se han aplicado tablas ni probado operaciones contra ese proyecto. Sin configuración, la web muestra un aviso y no intenta acceder al proyecto anterior.

## Configuración de Supabase

1. Crear el proyecto en la nueva cuenta.
2. Ejecutar `supabase/migrations/20261207091724_skws_initial.sql` en SQL Editor **del nuevo proyecto** una sola vez.
3. En Authentication → Users, crear tu usuario con correo y contraseña. Copiar su UUID.
4. Dar acceso de administrador desde SQL Editor:
   ```sql
   insert into public.skws_admins(user_id,display_name)
   values ('UUID_DEL_USUARIO','Tu nombre');
   ```
5. En `js/config.js`, introducir Project URL y clave pública `sb_publishable_...`. Nunca usar una clave secret o service_role.
6. Acceder por `admin-login.html`, abrir Miembros y cargar la lista de SKWS antes de usar el OCR.

Las tablas usan RLS. Solo los UUID autorizados en `skws_admins` pueden modificar miembros, convocatorias y estrategias. Los lectores públicos solo pueden consultar las columnas publicadas, sin borradores. Publicar comparte los nombres y asignaciones del equipo; guardar borrador no los publica. No se habilita el alta pública de administradores.

## GitHub Pages

En Settings → Pages → Build and deployment, seleccionar **GitHub Actions**. Ejecutar el workflow `Validate and deploy SKWS` si el primer intento se produjo antes de activar Pages. URL prevista: https://ayanabyte.github.io/SKWS-APP/.

## Desarrollo y comprobación

```sh
python -m http.server 8765
# En otra terminal:
for file in js/*.js; do node --check "$file" || exit 1; done
```

La aplicación usa el SDK Supabase 2.120.0 desde esm.sh y Tesseract 5.1.1 desde jsDelivr. Necesita conexión a esos CDN para cargar sus módulos y OCR. No hay paso de compilación.

Antes de usarla en producción, probar con el nuevo proyecto: acceso autorizado/no autorizado, alta de miembros, guardado y recuperación de borradores, publicación anónima sin acceso a borradores y OCR con capturas reales de SKWS.
